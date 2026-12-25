/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Trang quản trị, Cổng Mentor viết bằng React, mã nguồn: next/man/quan-tri · dấu 0fef70e43be47755 */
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
  function Song({ ve: ve2 }) {
    const cu = (0, import_react.useRef)(null);
    const lai = (0, import_react.useReducer)((n) => n + 1, 0)[1];
    (0, import_react.useLayoutEffect)(() => {
      window.addEventListener("qtr:go", lai);
      return () => window.removeEventListener("qtr:go", lai);
    }, [lai]);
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
  function keyForm() {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { "data-odaform": "key", className: "qtr-ra qtr-keyf", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "vh", htmlFor: "oda-key", children: "Mật khẩu máy chủ" }),
      pwBox(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(O, { id: "oda-key", className: "qtr-in", type: "password", autoComplete: "off", placeholder: "Mật khẩu máy chủ" })),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "qtr-btn pri", children: "Lưu mật khẩu" })
    ] });
  }
  function keyAsk() {
    const w = Qt.techWho(), z = A.zaloNum ? A.zaloNum() : "";
    return w ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      "Chưa có mật khẩu thì hỏi ",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: w }),
      "."
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      "Chưa có mật khẩu thì hỏi người quản lý trung tâm",
      z ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        " hoặc ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: chuoi`https://zalo.me/${z}`, target: "_blank", rel: "noopener", children: "nhắn Zalo trung tâm" })
      ] }) : null,
      ". Quản lý ghi tên người giữ mật khẩu ở ",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: Qt.secHref("CONTACT"), children: "Thông tin trung tâm" }),
      " để lần sau ai cũng biết."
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
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "co-busy qtr-busy", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "co-spin", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t })
    ] });
  }

  // man/quan-tri/form.tsx
  var import_html2 = __toESM(require_html());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var luoi = (key, path, L, style) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "qtr-grid", style: style ? css(style) : void 0, children: L.map(([k, x, l]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Boc, { children: field(key, path.concat(k), k, x, l) }, k)) });
  var Boc = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children });
  var con = (key, path, x) => Object.keys(x).map((kk) => [kk, x[kk], Qt.fieldLabel(key, path, kk)]);
  var donHet = (x) => Object.values(x).every(Qt.isScalar);
  function form(key, path, v) {
    const tuple = Array.isArray(v), lab = tuple ? Qt.tupleLabels(key, path) : null, goc2 = !path.length, an = Qt.MOVED[key + (goc2 ? "" : "." + path.join("."))] || [];
    const muc = (tuple ? v.map((x, i) => [i, x, lab && lab[i] || "Mục " + (i + 1)]) : Object.keys(v).map((k) => [k, v[k], Qt.fieldLabel(key, path, k)])).filter((e) => !an.includes(e[0]));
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
        khoi = khoi.filter((e) => !nho.includes(e));
        if (L.length)
          nhom.push(
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "qtr-card qtr-fg", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: t }),
              note ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-help", children: note }) : null,
              nho.map(([k, x, l]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Boc, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-help", style: css("margin:4px 0 8px"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: l }) }),
                luoi(key, path.concat(k), con(key, path.concat(k), x), "margin-bottom:18px")
              ] }, k)),
              luoi(key, path, L)
            ] }, t)
          );
      });
      don = don.filter((e) => !dung.has(e[0]));
      if (FPREVIEW[key])
        nhom.push(
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "qtr-card qtr-fg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: "Xem trước" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "qtr-fpv", "data-fpv": key, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Song, { ve: FPREVIEW[key] }) })
          ] }, "xem")
        );
    }
    let tech = null, truoc = [];
    if (key === "MENTOR_ROOM" && goc2) {
      const TK = ["api", "zoomVer", "zoomW", "zoomTrim", "autoAV", "autoAdmit"], UP = ["slots", "days", "rooms"], tl = don.filter((e) => TK.includes(e[0]));
      don = don.filter((e) => !TK.includes(e[0]));
      if (tl.length)
        tech = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { className: "qtr-card qtr-mqtext", children: [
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
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "qtr-days", role: "group", "aria-label": "Ngày trực trong tuần", children: [1, 2, 3, 4, 5, 6, 0].map((n) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "qtr-day", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(O, { type: "checkbox", "data-mqday": n, checked: on.includes(n) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: n ? "Thứ " + (n + 1) : "Chủ nhật" })
        ] }, n)) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-mute", children: "Bỏ tích hết = trực mọi ngày." })
      ] });
    }
    if ((key === "MENTOR_ROOM" || key === "AFI") && goc2 && k === "text" && x && typeof x === "object")
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { className: "qtr-card qtr-mqtext", "data-tour-at": "mq-text", children: [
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
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-acc", "data-accprev": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-acc-b", style: css(chuoi`background:${S.ac};box-shadow:0 3px 0 ${S.acD}`), children: "Học tiếp" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-acc-t", style: css(chuoi`background:${S.acT};color:${S.acI}`), children: "Đang chọn" }),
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
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cover qtr-cv-sq", "data-sq": "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-cv-prev", children: s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: s, alt: "Ảnh phòng hiện tại" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Chưa có ảnh: hiện số phòng" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cv-ctl", children: [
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
          className: "qtr-cover qtr-snd",
          "data-src": s,
          "data-def": chuoi`assets/mentor/${{ callSound: "goi-thay", turnSound: "toi-luot", lastSound: "goi-cuoi" }[k]}.mp3`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cv-ctl", children: [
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
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cover", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-cv-prev", children: s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: s, alt: "Ảnh bìa hiện tại" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Đang dùng bìa mặc định theo màu khóa" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cv-ctl", children: [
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
    if (k === "kind" && Qt.KIND[s]) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-ro", children: Qt.KIND[s] });
    if (/^\d{4}-\d{2}-\d{2}[ T]\d{1,2}:\d{2}$/.test(s) || !s && /giờ Việt Nam|năm-tháng-ngày giờ/.test(label || ""))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "datetime-local", className: "qtr-in qtr-dt", ...d, value: s.replace(" ", "T").replace(/T(\d):/, "T0$1:") });
    if (/^\d{4}-\d{2}-\d{2}$/.test(s) || !s && (/năm-tháng-ngày/.test(label || "") || Qt.DATEK.includes(key + "." + path.join("."))))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "date", className: "qtr-in qtr-dt", ...d, value: s });
    if (s.length > 70 || s.includes("\n") || Qt.LONG.includes(k))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(OVan, { className: "qtr-in qtr-ta", rows: Math.min(12, Math.max(2, Math.ceil(s.length / 90) + (s.split("\n").length - 1))), ...d, value: s });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: chuoi`qtr-in${k === "id" ? " mono" : ""}`, ...d, value: s, spellCheck: k === "id" ? false : void 0 });
  }
  function pvNote(t) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "qtr-help qtr-camp-w", children: [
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
      const R = Array.from({ length: mx }, (_, k) => k + 1), q = (n, e) => A.goalMonthPrice(G, n, e), kho = EX.map((e) => [e, mk.filter((m) => m <= mx && !q(m, e).camp)]).filter((x) => x[1].length && +c.pct > 0);
      if (!(+c.pct > 0)) out.push(/* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote("Ô giảm % còn trống nên chưa có ưu đãi.") }, out.length));
      kho.forEach((x) => out.push(pvNote(`${x[0]}: mốc ${x[1].join(", ")} tháng tính ra không thấp hơn giá thường nên app giữ giá thường.`)));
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
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-camp", children: [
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
        ["day", "ngày"],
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
          k === "id" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", children: /^GUIDEBOOK/.test(key) ? "App dùng mã này cho link và tên ảnh chụp nên bạn không nên đổi." : "App dùng mã này để lưu tiến độ của học viên nên bạn không nên đổi." }) : null
        ]
      }
    );
  }
  function scalarList(key, path, arr, label) {
    const ap = JSON.stringify(path), ty = typeof (arr[0] == null ? "" : arr[0]);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-list", "data-key": key, "data-path": ap, children: [
      arr.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-li", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-n", children: i + 1 }),
        input(key, path.concat(i), v, "", label),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-acts", children: rowActs(i, arr.length) })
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
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-list qtr-opts", "data-key": key, "data-path": JSON.stringify(path), children: [
        opts.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-li", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-rad", title: "Đáp án đúng", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "radio", name: chuoi`r${JSON.stringify(aPath)}`, "data-ans": Qt.fid(key, aPath), value: i, checked: !!(a === i) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "ABCDEFGH"[i] })
          ] }),
          input(key, path.concat(i), o, "", ""),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-acts", children: rowActs(i, opts.length) })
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
    const head = inlineTuple ? (lab || arr[0].map((x, i) => "Cột " + (i + 1))).slice(0, arr[0].length) : objs ? cols.map((c) => Qt.fieldLabel(key, path.concat(0), c)) : [lab ? lab[0] : "Nội dung"];
    const addBtn = discs && discs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-add", children: [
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
      if (Qt.TOURISH(key) && Qt.enumOf(key, c)[1]) return Qt.enumOf(key, c)[1][v] || v;
      if (typeof v === "boolean") return v ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.SVG('<path d="M5 12l5 5L20 7"/>', 16) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: "–" });
      if (typeof v === "number" && /price/i.test(c))
        return A.money(v) + (key === "APP_PLANS" && r.priceBy ? Object.keys(r.priceBy).filter((e) => r.priceBy[e] !== "" && r.priceBy[e] != null).map((e) => " · " + e + " " + A.money(+r.priceBy[e])).join("") : "");
      if (c === "a" && typeof v === "number") return "ABCDEFGH"[v] || v;
      return v == null ? null : String(v).slice(0, 80);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-tbl-wrap", "data-key": key, "data-path": ap, "data-pgl": Qt.fid(key, path), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-tbar", "data-tour-at": path.length ? void 0 : "ed-add", children: [
        searchBox,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-cnt", children: chuoi`${rows.length}${fq ? chuoi`/${arr.length}` : ""} mục` }),
        addBtn
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "n", children: "#" }),
          head.map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: h }, iK)),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "vh", children: "Thao tác" }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: rong(
          P.rows.map(([r, i], ri) => {
            const link = Qt.enc(key, path.concat(i));
            const cells = inlineTuple ? r.map((v, j) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: input(key, path.concat(i, j), v, "", head[j]) }, j)) : objs ? cols.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: j === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: link, children: cell(r, c) || /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "qtr-mute", children: "(trống)" }) }) : typeof r[c] === "boolean" ? cell(r, c) : cell(r, c) }, j)) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: link, children: Qt.titleOf(r, i) }) });
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { "data-tour-at": !ri && !path.length ? "ed-row" : void 0, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "n", children: i + 1 }),
              cells,
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { className: "act", children: [
                inlineTuple ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-ib", href: link, "aria-label": "Sửa", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.edit }) }),
                rowActs(i, arr.length)
              ] })
            ] }, ri);
          })
        ) || /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { colSpan: head.length + 2, className: "qtr-empty", children: fq ? "Không có mục nào khớp chữ lọc." : "Chưa có mục nào." }) }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: P.html })
    ] });
  }
  function mapView(key, path, obj) {
    const ks = Object.keys(obj), vals = Object.values(obj), fixed = Qt.fixedKeys(key, path), ap = JSON.stringify(path);
    const scal = vals.every(Qt.isScalar), strList = vals.every((v) => Array.isArray(v) && v.every((x) => typeof x === "string"));
    const addK = fixed ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-addkey", children: [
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
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-groups", children: ks.map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-grp", open: !!(ks.length < 4), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: Qt.keyLabel(key, path, k) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-cnt", children: chuoi`${obj[k].length} câu` })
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
            ) : /^#[0-9a-f]{6}$/i.test(v[c]) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-sw-c", style: css(chuoi`--c:${v[c]}`), title: v[c] }) : c === "price" ? A.money(v[c]) : v[c] == null ? "" : String(v[c]).slice(0, 80) }, iK2)) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "qtr-mute", children: Array.isArray(v) ? chuoi`${v.length} mục` : Qt.titleOf(v, 0) }),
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
    const sib = isItem ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-sib", children: [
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
    ] }) : !path.length && !Qt.isScalar(v) && (key in Qt.DRAFT || key in Qt.PUB || !Qt.same(Qt.W[key], Qt.DEF[key])) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "reset", "data-k": key, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.undo }),
      " Về nội dung gốc"
    ] }) }) : null;
    const PV = window.ITTS_PREVIEW_URL || "index.html";
    const tourPv = !path.length && key === "TOUR" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { className: "qtr-btn ghost sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.ext }),
        " Xem thử tour ở trang…"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: Object.entries(A.TOUR_PAGES || {}).map(([pg, P], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost sm", target: "_blank", rel: "noopener", href: PV + "?tour=" + pg + P.go(), children: P.name.replace(/ \(.*\)/, "") }, iK)) })
    ] }) : !path.length && key === "MENTOR_TOUR" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { className: "qtr-btn ghost sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.ext }),
        " Xem thử tour ở trang…"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: Object.entries(A.MENTOR_TOUR_PAGES || {}).map(([pg, P], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost sm", href: chuoi`mentor.html${P.go()}`, target: "_blank", rel: "noopener", children: P.name.replace(/ \(.*\)/, "") }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Cổng Mentor mở ở thẻ mới. Nếu máy này đã xem tour rồi, bạn bấm nút dấu hỏi trong cổng để chạy lại." })
    ] }) : !path.length && key === "ADMIN_TOUR" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs", children: [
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
        href: chuoi`${PV + "?hints=lai&tour=0#/khoa-hoc/" + (A.MAIN_COURSE || "vstep-b1")}/buoi-1/phan-1`,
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
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { "data-tour-at": "ed-form", children: key === "APP_PLANS" && !path.length && moPrice() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs qtr-old", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: "Các gói theo cách bán cũ (đang tắt)" }),
        node(key, path)
      ] }) : node(key, path) }),
      key === "CAMPS" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card qtr-fg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Xem trước giá" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-fpv", "data-fpv": "CAMPS", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: FPREVIEW.CAMPS }) })
      ] }) : null
    ] });
  }
  function moPrice() {
    const G = Qt.W.GOAL || {}, P = G.mPrice || {};
    if (G.mOn === false || !Object.keys(P).length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: Qt.same(P, (Qt.base("GOAL") || {}).mPrice) ? "Giá đang bán: theo tháng" : "Giá theo tháng" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn pri", href: Qt.enc("GOAL", ["mPrice"]), children: "Sửa giá theo tháng" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-stats", children: Object.keys(P).map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-stat", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`${e}, 1 tháng` }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: A.money(A.goalMonthPrice(G, 1, e, null, 0).price) }),
        A.goalPack(G, e)[0] !== e ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`Chung gói ${A.goalPack(G, e)[0]}` }) : null,
        +((Qt.base("GOAL") || {}).mPrice || {})[e] !== +P[e] ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`Bản nháp. Học viên đang thấy ${A.money(+((Qt.base("GOAL") || {}).mPrice || {})[e] || 0)}` }) : null
      ] }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-help", children: chuoi`Mỗi tháng mua thêm được giảm ${String(G.mStep || 0)}%, tối đa ${String(G.mMaxOff || 0)}%.` })
    ] });
  }
  function multiPage(sec) {
    const extra = sec.id === "demo" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: "Bật tài khoản mẫu" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-grid one", children: [
        field("RULES", ["demoAccount"], "demoAccount", (Qt.W.RULES || {}).demoAccount, Qt.fieldLabel("RULES", [], "demoAccount")),
        field("RULES", ["demoAll"], "demoAll", (Qt.W.RULES || {}).demoAll, Qt.fieldLabel("RULES", [], "demoAll")),
        field("RULES", ["demoNames"], "demoNames", (Qt.W.RULES || {}).demoNames, Qt.fieldLabel("RULES", [], "demoNames"))
      ] })
    ] }) : sec.id === "pricing" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card flush", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: "Giá bán từng module" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-help", children: "Đây là giá đang bán của từng module. Module nào để trống thì dùng giá mặc định bên dưới. Bạn bấm Sửa để đổi giá và số bài dùng thử." }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "qtr-ul in", children: Qt.modIds().map((mid, iK) => {
        const m = (Qt.W.MODULES || {})[mid] || {};
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: Qt.modName(mid) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-mute", children: m.price ? A.money(m.price) : "Giá mặc định" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "qtr-btn ghost sm", href: Qt.enc("MODULES", [mid]), children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.edit }),
            " Sửa"
          ] })
        ] }, iK);
      }) })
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
        if (k === "MENTOR_UNITS")
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_react2.Fragment, { children: [
            ["day", "week", "month"].filter((u) => v[u]).map((u, iK2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ch", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: chuoi`Mentor ${Qt.fieldLabel(k, [], u).toLowerCase()}` }),
                Qt.draftKeys().includes(k) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag amb", children: "Bản nháp" }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-grid", children: Object.keys(v[u]).map((kk, iK3) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: field(k, [u, kk], kk, v[u][kk], Qt.fieldLabel(k, [u], kk)) }, iK3)) })
            ] }, iK2)),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card qtr-fg", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Xem trước giá" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-fpv", "data-fpv": "MENTOR_UNITS", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: FPREVIEW.MENTOR_UNITS }) })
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
  var import_react3 = __toESM(require_react());
  var import_client = __toESM(require_client());
  var import_react_dom = __toESM(require_react_dom());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var goc = null;
  function ve(o, than, chiKhung = false) {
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
    o.querySelectorAll("[data-tat],[data-sure],[data-di]").forEach((b) => {
      const d = b.dataset;
      if (d.tat) b.disabled = d.tat === "mo";
      if (d.di) A.busyMark(b, false);
      delete d.tat;
      delete d.sure;
      delete d.di;
    });
  }
  function goVe() {
    if (goc) goc.unmount();
    goc = null;
  }
  function Ruot({ trang, dau, cuoi, children }) {
    return typeof children === "string" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("main", { className: "qtr-content", id: "qtr-content", children: [
      dau,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Chuoi, { h: dau ? children.replace(/^\s*<nav class="qtr-crumb"[\s\S]*?<\/nav>/, "") : children }),
      cuoi
    ] }, trang) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("main", { className: "qtr-content", id: "qtr-content", children: [
      dau,
      children,
      cuoi
    ] }, trang);
  }
  function Chuoi({ h }) {
    const o = (0, import_react3.useRef)(null);
    (0, import_react3.useLayoutEffect)(() => {
      o.current.innerHTML = h;
    }, [h]);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { ref: o, style: { display: "contents" } });
  }
  var trangDang = () => String(Qt.route) + (Qt.mqMsg() ? "/tin" : "");

  // man/quan-tri/mentor-cong.tsx
  var import_react6 = __toESM(require_react());
  var import_html6 = __toESM(require_html());

  // man/quan-tri/mentor-phong.tsx
  var import_react5 = __toESM(require_react());
  var import_html5 = __toESM(require_html());

  // man/quan-tri/mentor-admin.tsx
  var import_react4 = __toESM(require_react());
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
    const card = (m, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: chuoi`qtr-card mt-card${m.on === false ? " off" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "mp-av", children: Qt.mpInit(m.name) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { className: "qtr-in mt-name", "data-mt": "name", "data-i": i, value: m.name, placeholder: "Tên hiển thị, vd. Thầy Danh", "aria-label": "Tên Mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "qtr-sw", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { type: "checkbox", "data-mt": "on", "data-i": i, checked: !!(m.on !== false) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: m.on !== false ? "Đang dùng" : "Tạm khóa" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-ib danger", "data-a": "mtdel", "data-i": i, "aria-label": chuoi`Xóa Mentor ${m.name}`, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.trash }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "mt-lb", children: "Mã đăng nhập" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
          Qt.teamCodes[m.id] ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-amb", children: "mã mới, bấm Lưu để dùng" }) : m.hasCode ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Đã có mã" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Chưa có mã" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mtcode", "data-i": i, "data-tour-at": i ? "" : "mt-code", children: m.hasCode ? "Tạo mã mới (mã cũ hết dùng)" : "Tạo mã đăng nhập" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "mt-lb", children: "Câu gọi" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-voice", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Chon, { className: "qtr-in mt-sel", "data-mt": "xung", "data-i": i, "aria-label": "Cách gọi Mentor", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "thầy", selected: !!(m.xung !== "cô"), children: "Thầy" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "cô", selected: !!(m.xung === "cô"), children: "Cô" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Chon, { className: "qtr-in mt-sel", "data-mt": "voice", "data-i": i, "aria-label": "Giọng đọc câu gọi", children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "mt-lb", children: "Thống kê" }),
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
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "qtr-btn ghost", "data-a": "mtadd", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.plus }),
            " Thêm Mentor"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn pri", "data-a": "mtsave", disabled: !(Qt.teamDirty || Object.keys(Qt.teamCodes).length), children: "Lưu thay đổi" })
        ] })
      ] }),
      Qt.teamLive() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "qtr-mute", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: A.mq.api() && A.mq.srv() === "ok" ? "Chưa nhập mật khẩu máy chủ:" : "Bản demo:" }),
        " ",
        A.mq.api() && A.mq.srv() === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          "nhập mật khẩu máy chủ ở ô máy chủ thẻ ",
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
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "mt-list", "data-tour-at": "mt-list", children: rong(L.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react4.Fragment, { children: card(x, iK) }, iK))) || /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: Qt.TEAM ? "Chưa có Mentor nào. Bấm Thêm Mentor, nhập tên, tạo mã đăng nhập rồi Lưu." : "Đang tải danh sách Mentor…" }) }) }),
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
    const act = L.filter((m) => m.on !== false && String(m.name || "").trim()), D = Qt.TEAMDEMO, sel = D.id ? act.find((m) => m.id === D.id) : act[0], lost = D.id && !sel && Qt.TEAM;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "qtr-card mt-demo", "data-tour-at": "mt-demo", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { className: "mt-dh", children: "Mã dùng thử" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "qtr-sw", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { type: "checkbox", "data-mtd": "on", checked: !!D.tok }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: D.tok ? "Đang bật" : "Đang tắt" })
        ] })
      ] }),
      D.tok ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-voice", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { className: "qtr-in mono mt-tok", "data-mtd": "tok", value: D.tok, "aria-label": "Mã dùng thử", spellCheck: false, autoComplete: "off" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Chon, { className: "qtr-in mt-sel", "data-mtd": "id", "aria-label": "Vào cổng với tên", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "", children: "Vào với tên Mentor đầu tiên đang dùng" }),
            act.map((m, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: m.id, selected: !!(D.id === m.id), children: chuoi`Vào với tên ${m.name}` }, iK))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "mq-err mt-tokerr", role: "alert", children: Qt.mtTokErr() }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "exp-note warn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.info ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: A.icon.info(18) }) : null }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: lost ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children: "Mentor được chọn đã bị xóa hoặc tạm khóa nên mã này đang không vào được. Chọn lại tên rồi Lưu." }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
            "Mã hiện ở dòng gợi ý dưới khung đăng nhập Cổng Mentor: ai mở link cổng cũng vào được với tên ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: sel ? sel.name : "Mentor đầu tiên đang dùng" }),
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
    const st = N.net === false ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-red", children: "Không kết nối được máy chủ" }) : N.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-red", children: "Sai mật khẩu máy chủ" }) : N.at ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Đã nối máy chủ" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: chuoi`cập nhật ${A.mq.hm(N.at)}` })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Đang kết nối…" });
    const open = !key || N.err === "key" || N.net === false;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("details", { className: "qtr-card mqc-srv", "data-tour-at": "mq-server", open: !!open, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("summary", { children: [
        st,
        N.zoom === false ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-amb", children: "Máy chủ chưa có khóa Zoom" })
        ] }) : N.zoom ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Zoom sẵn sàng" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute mqc-srv-m", children: "Mật khẩu, kết nối" })
      ] }),
      A.mq.roomsOff().length && A.mq.api() ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { children: [
        noi(
          A.mq.roomsOff().map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: r.name || r.id }, iK)),
          ", "
        ),
        " chưa nối phòng Zoom nên học viên chưa thấy. ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-ra", style: css("display:inline-flex;justify-content:flex-start"), children: A.mq.roomsOff().map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn sm", "data-a": "mqroomset", "data-room": r.id, children: chuoi`Nối phòng Zoom cho ${r.name || r.id}` }, iK)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "qtr-ra", style: css("justify-content:flex-start;flex-wrap:wrap"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("label", { className: "vh", htmlFor: "mq-key", children: "Mật khẩu máy chủ" }),
        pwBox(/* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { id: "mq-key", className: "qtr-in", type: "password", autoComplete: "off", placeholder: "Mật khẩu máy chủ", value: key }), "max-width:260px"),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost", "data-a": "mqkey", children: key ? "Đổi mật khẩu" : "Lưu mật khẩu" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost", "data-a": "mqping", children: "Kiểm tra máy chủ" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: "Mật khẩu này do người phụ trách kỹ thuật đặt ở máy chủ, chỉ lưu trên máy này để xem các phòng, mời Mentor ra và khóa, lưu tài khoản Mentor, cộng bù. Cài đặt khung giờ, phòng, thời lượng lượt tự gửi lên máy chủ khi mở trang này." })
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: rong(R.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react4.Fragment, { children: row(x) }, iK))) || /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("td", { colSpan: 4, className: "qtr-empty", children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "qtr-h2", children: Qt.PORTAL ? "Lượt đã gặp gần đây" : "Lượt đã gặp và cộng bù" }),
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
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "trừ 1 ngày (lượt đầu trong ngày)" })
                  ] }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: rong(
                  noi(
                    cr.map((c, iK2) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_react5.Fragment, { children: [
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
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqs-gone mqs-shift${st.tone === "wait" ? " wait" : ""}`, role: st.k === "idle" ? "alert" : "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-gone-ic", "aria-hidden": "true", children: ic }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-gone-tx", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: tx }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-gone-acts", children: [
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
    const devLine = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqc-dev", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.devBox({ tour: "mqh-dev", need: "dNeedM", act: (k) => k === "noti" ? 'data-a="mqnoti"' : 'data-a="mqdev"' }) }) });
    const roomRow = (y) => {
      const Ly = A.mq.liveBy(y.id), xy = d.list.find((e) => e.room === y.id && ["in", "call"].includes(e.status));
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { className: Ly ? "on" : "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqc-dot", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqc-rn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: A.mq.roomLabel(y) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: Ly ? Ly.by + (Ly.mine ? " (bạn)" : "") + (xy ? " · " + xy.name + (xy.status === "in" ? " trong phòng" : " đang được gọi") : Ly.pause ? " · đang giải lao" : " · chưa có học viên") : "Chưa có Mentor" })
        ] }),
        !Qt.PORTAL && Ly && !Ly.mine ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm danger", "data-a": "mqkick", "data-room": y.id, "data-by": Ly.by, children: "Mời ra và khóa" }) : null
      ] });
    };
    const roomsList = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqc-rooms", "data-tour-at": "mqh-rooms", children: R.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: roomRow(x) }, iK)) });
    if (!mineR) {
      A.mq.zkSet("", []);
      A.mq.zxSet("");
      Qt.mqGoneWarned = Qt.mqSS("gwarn", "");
      Qt.mqGoneWait = Qt.mqSS("gwait", "");
      Qt.mqLastIn = null;
      Qt.mqPrevSt = "";
      clearTimeout(Qt.mqGoneTm);
      const free = R.filter((y) => !A.mq.liveBy(y.id)), can = !!free.length && (demo || live && key);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card mqc-lobby", "data-tour-at": "mqh-shift", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av mqc-av", "aria-hidden": "true", children: Qt.mpInit(nm || "M") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: nm ? chuoi`Sẵn sàng vào trực, ${nm}?` : "Sẵn sàng vào trực?" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqc-sub", children: [
          wait.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: wait.length }),
            " học viên đang chờ"
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Chưa có học viên chờ" }),
          chuoi` · ${free.length ? chuoi`còn ${free.length}/${R.length} phòng trống` : R.length ? "các phòng đều đã có Mentor" : "chưa có phòng nào nối Zoom"}`
        ] }),
        Qt.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { className: "mqc-name", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Tên học viên thấy" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { id: "mq-by", className: "qtr-in", maxLength: 60, placeholder: "Thầy Danh", value: myBy })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn pri mqc-go", "data-a": "mqgo", disabled: !can, children: [
          A.icon && A.icon.video ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.video(20) }) : null,
          " Vào trực"
        ] }),
        mqShiftNote(),
        mqOffNote(),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqc-hint", children: !R.length ? A.mq.tx(Qt.PORTAL ? "mpNoZoom" : "mpNoZoomQt") : !free.length ? A.mq.tx("mpFullShort") : !demo && !live ? A.mq.srv() === "off" ? "Chưa nối được máy chủ Mentor. Trang tự thử lại." : "Đang kết nối máy chủ…" : !demo && !key ? "Nhập mật khẩu máy chủ ở trên để vào trực." : "App tự vào phòng còn trống và mở phòng Mentor ngay trong trang." }),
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqh-zc-av", children: [
        wait2 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mqh-zc-pic${e ? "" : " be"}`, children: e ? zIni(e.name) : A.buddyArt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.buddyArt("hi", 76) }) : null }),
        e && A.buddyArt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqh-zc-bd", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.buddyArt("think", 30) }) }) : null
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
    const zoom = demo && Qt.mqZ.st !== "on" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-zslot mqh-zdemo", children: cur ? cur.status === "in" ? zBe(cur, cur.name, "Đang trong phòng") : zBe(cur, cur.name, "Đang gọi vào phòng", 1) : zBe(null, "Chưa có học viên trong phòng", pz >= 0 ? A.mq.tx("hBreak", { s: bS }) : "Có học viên vào hàng, app đổ chuông và mở video ở đây") }) : Qt.mqZ.st === "on" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { id: "mq-zslot", className: chuoi`mqh-zslot${Qt.mqZ.ok ? " ok" : ""}`, children: Qt.mqZ.ok ? null : zBe(cur || null, cur ? cur.name : "Phòng Mentor", "Đang mở video", 1) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-zrow", children: [
        Qt.mqZ.host ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-grn", children: "Bạn là chủ trì" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "Bạn đang vào như người tham gia" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: Qt.PORTAL ? "Báo quản trị kiểm tra kết nối phòng Mentor." : Qt.mqZ.why === "noapi" ? "Máy chủ chưa vào được vai chủ trì, kiểm tra khóa Zoom API." : Qt.mqZ.why || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzleave", children: "Rời phòng Mentor" })
      ] }),
      Qt.mqZ.wr && Qt.mqZ.wr !== "off" ? Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqh-hold-tip", children: "Học viên có thể phải chờ bạn cho vào. Khi thấy tên học viên ở phòng chờ, bạn bấm Người tham gia › Thừa nhận." }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "qtr-mute mqh-hold-tip", children: [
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
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: chuoi`mqh-zslot mqh-zoff${pz >= 0 ? " pz" : ""}${Qt.mqZ.err ? " err" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqh-zcall${Qt.mqZ.st === "joining" ? " wait" : ""}`, role: Qt.mqZ.st === "joining" ? "status" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqh-zc-av", children: [
          Qt.mqZ.st === "joining" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqh-zc-pic mqh-zart", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("img", { src: r.img || "assets/mentor/mentor-1.png", alt: "" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: Qt.mqZ.err ? "Chưa mở được phòng Mentor" : Qt.mqZ.st === "joining" ? "Đang mở phòng Mentor" : "Phòng Mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: Qt.mqZ.err ? Qt.mqZ.err : Qt.mqZ.st === "joining" ? "Chờ một chút nhé" : pz >= 0 ? A.mq.tx("hBreak", { s: bS }) : next.length ? "Có học viên đang chờ, app đang mở phòng cho bạn." : "Có học viên vào hàng, app đổ chuông và tự mở phòng." }),
        Qt.mqZ.st !== "joining" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-zrow", children: Qt.mqZ.err ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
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
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-zdev", children: devLine })
    ] });
    if (Qt.mqZ.st === "on") Qt.mqZAttach();
    setTimeout(() => {
      const bb = document.querySelector(".mqc-bar");
      if (bb) document.documentElement.style.setProperty("--mqbh", bb.offsetHeight + "px");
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mp-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { children: [
          "Trong Zoom ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: ppl.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzmuteall", children: "Tắt mic tất cả" })
      ] }),
      odd.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqh-odd", role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: odd.map((u) => u.name).join(", ") }),
        chuoi` không khớp lượt nào${A.MENTOR_ROOM.autoKick !== false ? ", app sẽ tự mời ra sau 20 giây" : ""}. Nếu là học viên vào bằng tên khác, bấm Đúng học viên.`
      ] }) : null,
      cur && !cm ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "qtr-mute", children: [
        "Chưa thấy ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: cur.name }),
        " trong Zoom."
      ] }) : null,
      ppl.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqh-ppl", children: ppl.map((u, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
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
    const goneBox = goneLong ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqs-gone${gW ? " wait" : ""}`, role: gW ? "status" : "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-gone-ic", "aria-hidden": "true", children: A.icon && A.icon[gW ? "timer" : "alert"] ? A.icon[gW ? "timer" : "alert"](18) : "!" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-gone-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: A.mq.tx(gW ? "goneWaitT" : "goneT", { name: Qt.mqNm(cur.name) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
          chuoi`${A.mq.tx("goneS")} · ${A.mq.tx("goneAway")} `,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { "data-mqaway": Qt.mqGoneAt, children: Qt.mqClock(now - Qt.mqGoneAt) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-gone-acts", children: [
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
    const ring = need ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-ring", role: "alert", children: [
      A.icon && A.icon.bell ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.bell(20) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${next.length} học viên đang chờ.` }),
        " ",
        Qt.mqZ.err ? "Phòng Mentor chưa mở được nên app chưa mời ai." : "App đang mở phòng Mentor cho bạn."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn pri", "data-a": "mqzopen", disabled: !!Qt.mqZ.st, children: Qt.mqZ.st ? "Đang mở…" : Qt.mqZ.err ? "Thử lại" : "Vào phòng Mentor" })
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
    const bar = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "mqc-bar", "data-tour-at": "mqh-room", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-id", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av", "aria-hidden": "true", children: Qt.mpInit(L.by) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqc-rn", children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-acts", "data-tour-at": "mqh-shift", children: [
        turnBtns,
        cur && pz < 0 ? null : pauseBtn,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqc-sep", "aria-hidden": "true" }),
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
    const idh = (e, withBack) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-idh", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mp-av sm${vk === "live" ? " live" : vk === "live left" ? " off" : ""}`, "aria-hidden": "true", children: Qt.mpInit(e.name) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-idt", children: [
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
    const scol = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "qtr-card mqs-st", "data-tour-at": "mqh-student", children: sx ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: mqStudent(sx, "", "info", /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "mqs-sh", children: "Hồ sơ học viên" })) }, sx.id) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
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
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-tx", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
                live2 ? mqStLabel(e, "Đang gọi") : Qt.mqTime(e.endAt || e.at) + (e.status === "skip" ? " · " + A.mq.skipTx(e).toLowerCase() : (() => {
                  const u = e.used != null ? +e.used : e.inAt && e.endAt ? e.endAt - e.inAt : 0;
                  return u > 0 ? " · gặp " + Qt.mqClock(u) : "";
                })()),
                live2 || e.status === "skip" ? null : e.noteAt ? e.hw ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-ok", children: "đã ghi chú, giao bài" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-ok", children: "đã ghi chú" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-todo", children: "chưa ghi chú" })
                ] }),
                e.rate ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-star", children: Qt.mqStars(e.rate) })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqs-tq", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.qHTML(e.text, 90) }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-tgo", "aria-hidden": "true", children: A.icon && A.icon.next ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.next(16) }) : null })
          ]
        }
      ) });
    };
    const tHint = today.length && !Qt.mqTHint0;
    const todayList = today.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      tHint ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqs-thint", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-thint-i", "aria-hidden": "true", children: A.icon && A.icon.next ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.next(16) }) : null }),
        "Bấm một lượt để xem lại hồ sơ và ghi chú"
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqs-today", children: today.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: todayRow(e) }, iK)) })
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
    const others = R.filter((y) => y.id !== r.id), oRooms = others.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqs-orooms", "data-tour-at": "mqh-rooms", children: others.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: oRoom(x) }, iK)) }) : null;
    const asksN = (d.asks || []).filter((a) => a.status === "new").length;
    const nx0 = next[0], oShort = others.map((y) => {
      const Ly = A.mq.liveBy(y.id), n = wait.filter((e) => e.want === y.id).length;
      return `${A.mq.roomLabel(y)}: ${Ly ? Ly.by : "chưa có Mentor"}${n ? " · " + n + " chờ" : ""}`;
    }).join(" · ");
    const qstrip = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: chuoi`mqs-qs${Qt.mqQOpen ? " open" : ""}${next.length ? " has" : ""}`, "data-tour-at": "mqh-next", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-qs-h", children: [
        next.length || cur ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-qs-n", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Hàng chờ" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "0" })
        ] }),
        next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          Qt.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-qs-av", "aria-hidden": "true", children: [
            next.slice(0, 4).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mp-av sm${i ? "" : " first"}`, "data-id": e.id, children: String(e.name || "").trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase() }, i)),
            next.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av sm mqs-qs-more", children: chuoi`+${next.length - 4}` }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-qs-t", children: [
            "Tiếp theo: ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: nx0.name }),
            chuoi` · chờ ${Math.floor((now - nx0.at) / 6e4)} phút`
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-qs-t qtr-mute", children: "Chưa có ai chờ" }),
        oShort && !Qt.mqQOpen ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-qs-o qtr-mute", "data-tour-at": "mqh-rooms", children: oShort }) : null,
        asksN ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "mqs-qs-ask", "data-a": "mqasks", children: chuoi`${asksN} tin nhắn hỏi chờ trả lời` }) : null,
        others.length && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm mqs-qs-btn", "data-a": "mqqopen", "aria-expanded": Qt.mqQOpen, children: Qt.mqQOpen ? "Thu gọn" : "Các phòng" }) : null
      ] }),
      Qt.mqQOpen && others.length && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqs-qs-b", children: oRooms }) : null
    ] });
    const qRow = (e, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-trow mqs-wrow", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av sm", "aria-hidden": "true", children: Qt.mpInit(e.name) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
          chuoi`${i === 0 ? "Tiếp theo · " : ""}chờ ${Math.floor((now - e.at) / 6e4)} phút${A.mq.turnsOf(e).length ? chuoi` · đã gặp ${A.mq.turnsOf(e).filter((t) => t.status === "done").length} lần` : " · lần đầu"}`,
          e.back ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " · ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-todo", children: "giữ chỗ" })
          ] }) : null,
          e.skill && e.skill !== "Chung" ? chuoi` · ${e.skill}` : ""
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqs-tq", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.qHTML(e.text, 90) }) })
      ] })
    ] }) });
    const wcol = cur || next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card mqs-q mqs-wq", "data-tour-at": "mqh-queue", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { className: "mqs-th", children: [
        "Hàng chờ",
        next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", title: "Số người đang chờ", children: next.length })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("ul", { className: "mqs-today", children: [
        cur ? todayRow(cur, 1) : null,
        next.slice(0, 20).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: qRow(x, iK) }, x.id))
      ] }),
      next.length > 20 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqs-wq-0", children: A.mq.tx("wqMore", { n: next.length - 20 }) }) : null,
      !next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqs-wq-0", children: A.mq.tx("wqEmpty") }) : null
    ] }) : null;
    const qcol = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card mqs-q", "data-tour-at": "mqh-today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { className: "mqs-th", children: [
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
    const idle = !demo && !cur && !next.length && !zIn ? pz >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-ring idle pz", role: "status", children: [
      A.icon && A.icon.timer ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.timer(20) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: A.mq.tx("hBreak", { s: bS }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-ring idle", role: "status", children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(20) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Bạn đang trực." }),
        " ",
        A.mq.tx("mOnDuty")
      ] })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      bar,
      snd,
      ring,
      idle,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-grid2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqh-z", "data-tour-at": "mqh-zoom", children: [
            qstrip,
            zoom,
            ctl
          ] }),
          sx ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: chuoi`qtr-card mqs-notec mqs-v mqs-v-${vk}`, "data-tour-at": "mqh-note", children: [
            idh(sx, 1),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: mqStudent(sx, "", "form") }, sx.id)
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("aside", { className: "mqs-side", children: [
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
      ] })
    ] });
  }
  function mqSaveBtn(e, D) {
    return !Qt.mqLive(e) ? D.dirty || !e.noteAt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      D.dirty && Qt.mqDkOk["n:" + e.id] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-autos qtr-mute", children: A.mq.tx("mpDraft") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: chuoi`qtr-btn ${D.dirty ? "pri" : "ghost"} sm`, "data-a": "mqnsave", "data-id": e.id, children: "Lưu" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-autos qtr-mute", children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(14) }) : null,
      " Đã lưu"
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-autos qtr-mute", role: "status", children: D.bad ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Chưa lưu: link tài liệu phải bắt đầu bằng https://" }) : D.fail ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Chưa lưu được, đang thử lại…" }) : D.dirty || D.wait ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Đang lưu…" }) : e.noteAt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(14) }) : null,
      chuoi` Đã lưu lúc ${Qt.mqTime(e.noteAt)}`
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Tự lưu khi bạn ghi" }) });
  }
  function mqTypesHTML(P) {
    const L = P && P.wt || [];
    if (!L.length)
      return P && (P.weak || []).length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqp-weak", children: (P.weak || []).map((w, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: w }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Chưa làm câu Đọc, Nghe nào trong Luyện tập nên chưa có số liệu." });
    const ok = L.filter((w) => w[3] && w[2]).sort((a, b) => a[1] / a[2] - b[1] / b[2]), few = L.length - ok.length, tm = A.typeMin && A.typeMin() || 5;
    const row = (w) => {
      const M2 = Qt.MQT()[w[0]] || { name: w[0] }, p = Math.round(w[1] / w[2] * 100), cls = p >= 80 ? "hi" : p >= 50 ? "mid" : "lo";
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqw-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
          M2.name,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`${M2.skill === "listening" ? "Nghe" : "Đọc"} · đúng ${w[1]}/${w[2]} câu` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqw-bar", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: cls, style: css(chuoi`width:${p}%`) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${p}%` })
      ] });
    };
    const W = Qt.mqWeakest(P), M = W && Qt.MQT()[W[0]], hw = (P.hw || [])[0];
    const sug = W && M && M.tip ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqw-sug", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`Mẹo nên nhắc (${M.name}):` }),
      " ",
      M.tip
    ] }) : null;
    const hwH = hw ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqw-hw", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Bài giao gần nhất:" }),
      chuoi` ${(Qt.MQT()[hw.t] || {}).name || hw.t} ${hw.n} câu · `,
      hw.res ? chuoi`đã làm, đúng ${hw.res.r}/${hw.res.n}${hw.b != null ? chuoi` (trước ${hw.b}%)` : ""}` : hw.due && hw.due < A.dayKey(/* @__PURE__ */ new Date()) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-red", children: "quá hạn" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "chưa làm" })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      ok.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqw", children: ok.slice(0, 4).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react5.Fragment, { children: row(x) }, iK)) }) : null,
      ok.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqw-note", children: chuoi`Còn ${ok.length - 4} dạng tốt hơn.` }) : null,
      few ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqw-note", children: chuoi`${few} dạng chưa đủ ${tm} câu để đánh giá.` }) : null,
      sug,
      hwH
    ] });
  }
  function mqHwForm(e, D) {
    const T = Object.keys(Qt.MQT()), h = D.hw, nm = (t) => (Qt.MQT()[t] || {}).name || t, dm = (d) => d ? d.slice(8, 10) + "/" + d.slice(5, 7) : "";
    const lab = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-sl", children: "Bài luyện" });
    if (!h) {
      const W = ((e.prof || {}).wt || []).filter((w) => w[2] && w[3] && w[1] / w[2] < 0.8).sort((a, b) => a[1] / a[2] - b[1] / b[2]).slice(0, 1);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-f mqs-hw mqs-hwr", children: [
        lab,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-chips mqs-hwq", children: [
          W.map((w, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqhw", "data-id": e.id, "data-t": "", children: W.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Dạng khác" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.plus }),
            " Giao bài luyện"
          ] }) })
        ] })
      ] });
    }
    const sv = e.hw && !D.hwEdit && e.hw.t === h.t && +e.hw.n === +h.n && (e.hw.due || "") === (h.due || "") && (e.hw.msg || "") === (h.msg || "");
    if (sv)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-f mqs-hw mqs-hwr", children: [
        lab,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-hwdone", children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-hw-g", children: [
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
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqs-noq", children: [
        sk,
        q
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-qbox", children: [
      sk,
      q,
      fl,
      ctx
    ] });
  }
  function mqStudent(e, label, mode, head) {
    const C = A.mq.cfg(), P = e.prof || null, prev = A.mq.turnsOf(e).filter((t) => ["done", "skip"].includes(t.status)), asks = A.mq.asksOf(e), D = Qt.mqDraft(e);
    const RL = C.rateLabels || [], TG = C.noteTags || [];
    const X = A.mq.tx;
    const prof = P ? (() => {
      const pg = Math.max(0, Math.min(100, +P.prog || 0));
      const m = P.muc, muc = m && m.ex ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqp-goal", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: m.g ? X("pGoal", { s: m.ex + " " + m.g }) : X("pGoal0", { s: m.ex }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: [
          m.d ? X("pExam", {
            d: m.d.slice(8, 10) + "/" + m.d.slice(5, 7),
            n: Math.max(0, Math.round((Date.parse(m.d) - Date.parse(A.mq.vday())) / 864e5))
          }) : X("pExam0"),
          m.sp ? X("pPace", { s: String(m.sp).toLowerCase() }) : ""
        ].filter(Boolean).join(" · ") })
      ] }) : null;
      const crs = P.course ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqp-crs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqp-crs-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: P.course }),
          pg ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: chuoi`${pg}%` }) : null
        ] }),
        pg ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqw-bar", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { style: css(chuoi`width:${pg}%`) }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: P.last ? X("pLast", { s: P.last }) : X("pNoLesson") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqp-e", children: X("pNoCourse") });
      const oddsOn = P.odds || P.vs !== 0;
      const tile = (l, v) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: l }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: v })
      ] });
      const tiles = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqp-tiles${oddsOn ? "" : " one"}`, children: [
        oddsOn ? tile(X("pOdds"), P.odds ? P.odds : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: P.ow ? X("pOddsWait", { n: P.ow }) : X("pOddsNone") })) : null,
        tile(X("pStreak"), P.streak ? X("pStreakN", { n: +P.streak }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: X("pStreak0") }))
      ] });
      const T = P.tests || [], f1 = (v) => Number.isFinite(+v) ? (+v).toFixed(1) : String(v);
      const tests = T.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqp-tests", children: T.map((t, iK) => {
        const x = Qt.mqTestLabel(t), dd = t.d ? String(t.d).slice(8, 10) + "/" + String(t.d).slice(5, 7) : "";
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqp-tk", children: x.k }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqp-tn", title: t.n || "", children: [
            x.n,
            dd ? chuoi` · ${dd}` : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqp-sc", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: f1(t.s) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "/10" })
          ] })
        ] }, iK);
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqp-e", children: X("pNoTests") });
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        muc,
        crs,
        tiles,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mqp-h", children: X("pTests") }),
        tests
      ] });
    })() : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqp-e", children: X("pOld") });
    const prevH = prev.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqs-prev", children: prev.slice(0, 3).map((t, iK) => {
        const qh = A.mq.qHTML(t.text, 90), q = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: qh }), real = qh.indexOf("mq-noq") < 0;
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: Qt.mqTime(t.endAt || t.at) }),
          t.rate ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-star", title: RL[t.rate - 1] || "", children: Qt.mqStars(t.rate) })
          ] }) : null,
          (t.tags || []).map((g, iK2) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_react5.Fragment, { children: [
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
      prev.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqw-note", children: chuoi`Và ${prev.length - 3} lượt trước nữa.` }) : null
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: A.mq.tx("pFirst") });
    const asksH = asks.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "qtr-mute", children: [
      chuoi`${asks.length} tin nhắn hỏi Mentor, gần nhất: “${String(asks[0].text || "").slice(0, 100)}”`,
      asks[0].status === "new" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "chờ trả lời" })
      ] }) : null
    ] }) : null;
    const nt = Qt.mqNTab === "tip" ? "tip" : "note";
    const form3 = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-note", "data-mqnid": e.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-nh", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { children: "Ghi chú lượt" }),
        mqSaveBtn(e, D)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-nrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-nl", children: "Mức hiểu bài" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "seg mqs-seg", role: "group", "aria-label": "Mức hiểu bài", children: [1, 2, 3, 4, 5].map((n, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", "data-a": "mqnrate", "data-id": e.id, "data-n": n, "aria-pressed": D.rate === n, title: RL[n - 1] || "", children: RL[n - 1] || String(n) }, iK)) })
      ] }),
      TG.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-nrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-nl", children: "Nhãn" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Nhãn", children: TG.map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-chip sm", "data-a": "mqntag", "data-id": e.id, "data-tag": g, "aria-pressed": D.tags.includes(g), children: g }, iK)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-comp", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqs-ctabs", role: "tablist", children: [
          ["note", "Ghi chú riêng", "chỉ Mentor thấy"],
          ["tip", "Lời dặn học viên", "hiện trong app"]
        ].map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { role: "tab", "data-a": "mqntab", "data-t": x[0], "aria-selected": nt === x[0], children: [
          x[1],
          D[x[0]] && nt !== x[0] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqs-has", "aria-label": "đã có nội dung" })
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
        nt === "tip" && (C.noteTpl || []).length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqs-cfoot", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Chon, { className: "qtr-in mqs-pick", "data-mqntpl": "", "data-id": e.id, "aria-label": "Chèn mẫu lời dặn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: "", children: "Chèn mẫu lời dặn…" }),
          C.noteTpl.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: i, children: String(t).slice(0, 90) }, i))
        ] }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-send", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-nl", children: "Gửi kèm cho học viên" }),
        mqHwForm(e, D),
        D.docs.map((z, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-ra mqs-doc", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { className: "qtr-in", "data-mqn": "doc-t", "data-i": i, "data-id": e.id, value: z.t, placeholder: "Tên tài liệu", "aria-label": "Tên tài liệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { className: "qtr-in", "data-mqn": "doc-u", "data-i": i, "data-id": e.id, value: z.u, placeholder: "https://…", "aria-label": "Link tài liệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-ib danger", "data-a": "mqndocrm", "data-id": e.id, "data-i": i, "aria-label": "Bỏ tài liệu", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.trash }) })
        ] }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-ra mqs-sacts", children: (C.docLib || []).length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Chon, { className: "qtr-in mqs-pick", "data-mqnlib": "", "data-id": e.id, "aria-label": "Gửi tài liệu", children: [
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
      head || /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "mqp-sec", children: prof }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "mqp-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mqp-h", children: A.mq.tx("pTypes") }),
        mqTypesHTML(P || {})
      ] }),
      prev.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "mqp-sec mqp-more", open: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("summary", { className: "mqp-h", children: [
          A.mq.tx("pPrev"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: prev.length }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.chev })
        ] }),
        prevH,
        asksH
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "mqp-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mqp-h", children: A.mq.tx("pPrev") }),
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
    const PA = A.pager(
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-ph mqc-ph", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { children: Qt.mqMsg() ? "Tin nhắn hỏi" : "Điều hành buổi" }),
        Qt.mqMsg() ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Câu hỏi học viên nhắn. Bạn trả lời xong, học viên thấy ngay trong app." }) : null
      ] }) }),
      Qt.PORTAL ? mpConn() : mqServer(),
      iss ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "qtr-card mqh-held", role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${iss} sự cố Mentor báo chưa xử lý.` }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { href: Qt.secHref("mtiss"), children: "Xem ở Sự cố Mentor báo" })
      ] }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-wrap", children: host }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mq-askg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "qtr-h2 mq-asks-h", children: "Tin nhắn hỏi Mentor" }),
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
              PA.rows.map((a, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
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
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { className: "mq-ansc", children: [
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
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: PA.html })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "qtr-h2", children: A.mq.hb() ? "Mời hoặc bỏ từng người đang chờ" : chuoi`Hàng chờ (${wait.length})` }),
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
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("aside", { className: "qtr-side mp-side", id: "qtr-side", "data-tour-at": "nav", children: [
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
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "qtr-top mp-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-ib qtr-menu", "data-a": "menu", "aria-label": "Mở menu", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: Qt.IC.menu }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-crumb", children: Qt.mqMsg() ? "Tin nhắn hỏi" : (Qt.SEC[Qt.route] || {}).name || "" }),
          st ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: chuoi`mp-state ${lv ? "on" : ""}`, children: [
            lv ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", {}) : null,
            st
          ] }) : null,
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
    if (loading && localStorage.getItem(A.mq.AKEY)) return portalShell(/* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-boot", children: qtrBusy(A.mq.tx("mpLoading")) }), true);
    if (Qt.mqBye)
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-login", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "mp-login-card mp-bye", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", className: "mp-logo", width: 320, height: 164 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: A.mq.tx("mByeT", { time: A.mq.hm(Qt.mqBye.at) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-bye-l", children: Qt.mqBye.L.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.icon.check(18) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t })
        ] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: A.mq.tx("mByeOut") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "qtr-btn pri mp-go", "data-a": "mpbye", children: A.mq.tx("mByeBtn") })
      ] }) });
    const hint = mpHintHTML();
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-login", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("form", { className: "mp-login-card", "data-mpform": "", noValidate: true, "data-tour-at": "mp-login", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", className: "mp-logo", width: 320, height: 164 }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "eyebrow", children: "Dành cho Mentor" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: "Cổng Mentor" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Gọi video, trả lời câu hỏi và chấm bài cho học viên." }),
      loading ? null : mqShiftNote(),
      loading ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-wait", "aria-busy": "true", children: [
        qtrBusy(A.mq.tx("mpLoading")),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-sk ln" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-sk" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-sk" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "qtr-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: A.mq.tx("mpTokLabel") }),
          pwBox(
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              O,
              {
                id: "mp-code",
                name: "mp-tok",
                className: "qtr-in",
                type: "password",
                autoComplete: "off",
                "data-lpignore": "true",
                spellCheck: false,
                placeholder: A.mq.tx("mpTokPh")
              }
            )
          )
        ] }),
        Qt.MEERR ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "mq-err", role: "alert", children: Qt.MEERR }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-btn pri mp-go", type: "submit", children: A.mq.tx("mpTokBtn") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute mp-small", children: A.mq.tx("mpTokNote") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-hint", children: hint })
      ] })
    ] }) });
  }
  function mpHintHTML() {
    const tok = Qt.mpTok(), t = tok ? A.mq.tx("mpTokHint", { token: "\0" }) : "";
    if (!t) return null;
    const [a, b2] = t.split("\0");
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "qtr-mute mp-small", children: [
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
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "exp-note warn mqc-autoend", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.clock ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.icon.clock(18) }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: A.mq.tx(v.k, { time: A.mq.hm(v.at), who }) })
    ] });
  }
  function mqOffNote() {
    if (!A.mq || A.mq.hoursNow() || !A.mq.rooms().length) return null;
    const t = A.mq.tx("mOffHrs", { next: A.mq.nextTxt() });
    if (!t) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "exp-note mqc-autoend", role: "note", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.clock ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.icon.clock(18) }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: t })
    ] });
  }
  function mpDemoNote() {
    return Qt.ME && Qt.ME.demo ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: "qtr-card mp-demo", children: [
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
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: chuoi`mp-dot${L ? " on" : ""}` }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: A.mq.roomLabel(r) }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute", children: L ? chuoi`${L.by + (L.mine ? " (bạn)" : "")} đang trực` : "chưa có Mentor trực" })
        ] }, iK);
      })
    );
    const free = A.mq.rooms().filter((r) => !A.mq.liveBy(r.id)).length;
    const hero = lv ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-hero-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-grn", children: "Đang trực" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { children: chuoi`Bạn đang trực ${A.mq.roomLabel(lv)}` }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: chuoi`${wait.length} học viên đang chờ.` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { className: "qtr-btn pri", href: Qt.secHref("mentorq"), children: "Mở Điều hành buổi" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-hero-tx", children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "qtr-card mp-hero", "data-tour-at": "mp-now", children: hero }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card", "data-tour-at": "mp-todo", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Việc cần làm" }),
          todo ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-todo", children: todo }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Không có việc tồn. Tốt lắm!" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card", "data-tour-at": "mp-recent", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-h", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Học viên gặp gần đây" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: Qt.secHref("mstud"), children: "Xem tất cả" })
          ] }),
          recent.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-list", children: recent.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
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
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-col", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Phòng lúc này" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-live", children: live || /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { className: "qtr-mute", children: "Chưa có phòng nào." }) })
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
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-unit", children: chuoi`· ${st.mins} phút` })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "Mức hiểu bài trung bình" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: st.avg ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
            st.avg,
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-unit", children: "/5" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children: "–" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute mp-small", children: st.rn ? chuoi`theo ${st.rn} lượt bạn đã chấm` : "chấm nhanh sau mỗi lượt để có số này" })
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
    const q = Qt.mpQ.trim().toLowerCase(), list2 = Object.values(G).filter(
      (L) => !q || L.some((e) => [e.name, e.text, e.note, e.tip, (e.tags || []).join(" ")].join(" ").toLowerCase().includes(q))
    );
    const P = A.pager("mp-stud", list2, { admin: true, out: true, key: q, prev: A.mq.tx("hPrev"), next: A.mq.tx("hNext") });
    const card = (L) => {
      const e0 = L[0], rated = L.filter((e) => e.rate), avg = rated.length ? Math.round(rated.reduce((t, e) => t + e.rate, 0) / rated.length) : 0, tags = [...new Set(L.flatMap((e) => e.tags || []))];
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: "qtr-card mp-st", open: !!(Qt.mpEdit && L.some((e) => e.id === Qt.mpEdit)), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-av", children: Qt.mpInit(e0.name) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-st-h", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: e0.name }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute", children: chuoi`${L.length} lượt · gần nhất ${Qt.mqTime(e0.endAt || e0.at)}` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-st-r", children: [
            mpStars(avg),
            tags.slice(0, 3).map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag", children: g }, iK)),
            L.some((e) => e.status === "done" && !e.noteAt) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-amb", children: "có lượt chưa ghi chú" }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ol", { className: "mp-turns", children: L.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-h", children: [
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
          Qt.mpEdit === e.id ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-edit", children: mqStudent(e, "Ghi chú lượt") }) : null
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
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-cnt", children: chuoi`${list2.length} học viên · ${T.length} lượt` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-studs", "data-tour-at": "mp-stud", "data-pgl": "mp-stud", children: rong(P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react6.Fragment, { children: card(x) }, iK))) || /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: q ? "Không có học viên nào khớp." : "Chưa có lượt nào. Sau mỗi lượt, học viên hiện ở đây cùng ghi chú và đánh giá của bạn." }) }) }),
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
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card mp-form", "data-tour-at": "mp-issue", children: [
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
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "qtr-h2", children: "Sự cố bạn đã báo" }),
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
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "qtr-card mp-conn", "data-tour-at": "mq-server", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { children: [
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
    return n ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "mqs-star", "aria-label": chuoi`${n}/5`, children: [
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
    sotay: () => sotay,
    tabHead: () => tabHead,
    todoCard: () => todoCard,
    todoRows: () => todoRows,
    xbKhoi: () => xbKhoi
  });
  var import_react7 = __toESM(require_react());
  var import_html7 = __toESM(require_html());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  function tabHead(cx) {
    const items = [[Qt.SEC[cx.menu] ? Qt.SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
    if (items[1] && items[0][0] === items[1][0]) items.shift();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      crumbHtml(items),
      cx.tabs ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("nav", { className: "st-tabs qtr-tabs", "data-tour-at": "tabs", "aria-label": chuoi`Các phần của ${cx.chain[cx.chain.length - 1][0]}`, children: cx.tabs.map(([l, h], i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: h, className: i === cx.act ? "on" : "", "aria-current": i === cx.act ? "page" : void 0, children: l }, i)) }) : null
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
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Module" }),
        descHtml(Qt.SEC.modhub.desc + " Mức giảm khi mua từ 2 module và giá cả bộ được sửa ở Bán hàng › Bảng giá › Module.")
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-mods", "data-tour-at": "mod-list", children: Qt.modIds().map((id, iK) => {
        const m = M[id] || {}, t = Qt.MOD_TABS[id] || [];
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-card qtr-link qtr-mod", href: Qt.modTabs(id)[0][1], children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: m.name || id }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "qtr-mute", children: [
              String(m.desc || "").slice(0, 110),
              String(m.desc || "").length > 110 ? "…" : ""
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "qtr-mod-meta", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: m.price != null ? A.money ? A.money(m.price) : m.price : "" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: chuoi`Dùng thử ${m.trial != null ? m.trial : 0} ${m.unit || "bài"}` }),
              t.map(([l, s], iK2) => cnt(s) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: chuoi`${l}: ${cnt(s)}` }, iK2) : null)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.chev })
        ] }, iK);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: "Bạn tự sửa được nội dung, giá và số bài dùng thử ở trang của từng module. Khi cần thêm module mới, bạn nhờ người phụ trách kỹ thuật." })
    ] });
  }
  function coursesHub() {
    const st = (cid) => A.studio && A.studio.course ? A.studio.course(cid) : null;
    const ex = [...new Set(Qt.courseList().map((c) => c.exam || "Khác"))];
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Khóa học" }),
          descHtml(Qt.SEC.courses.desc + " Học phí theo tháng, sửa ở Bán hàng › Trang chọn lộ trình › Bán theo tháng.")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost", href: Qt.enc("COURSES", []), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.plus }),
          " Thêm hoặc xếp lại khóa"
        ] }) })
      ] }),
      ex.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: x }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-mods in", "data-tour-at": x === ex[0] ? "course-list" : "", children: Qt.courseList().filter((c) => (c.exam || "Khác") === x).map((c, iK2) => {
          const s = st(c.id);
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-card qtr-mod qtr-mod-c", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-link", href: chuoi`#/khoa-hoc/${encodeURIComponent(c.id)}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: Qt.courseName(c) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mod-meta", children: s ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: chuoi`${s.done}/${s.total || c.sessions || 0} bài có nội dung` }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: chuoi`${s.practice.length} đề luyện` }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: chuoi`${s.mocks.length} đề thi thử` })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: chuoi`${c.sessions || 0} bài` }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.chev })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-mod-acts", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", href: s ? s.href : chuoi`#/soan/khoa-hoc/${encodeURIComponent(c.id)}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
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
      const list2 = (L, one2) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-ul", children: L.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: t.href, children: t.title }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: t.skill || one2 })
      ] }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: chuoi`Chưa có ${one2} nào gắn với khóa này.` });
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Đề của khóa" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: chuoi`Đề luyện tập và thi thử gắn với ${Qt.courseName(c)}. Bạn bấm tên đề để mở trình soạn. Muốn xem đề “Dùng chung” và đề của khóa khác, bạn vào Luyện tập hoặc Thi thử trên menu.` })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-cols", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Đề luyện tập" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", href: "#/soan/luyen-tap", children: [
                "Mở Luyện tập ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.chev })
              ] })
            ] }),
            list2(s.practice, "đề luyện tập")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Đề thi thử" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", href: "#/soan/thi-thu", children: [
                "Mở Thi thử ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.chev })
              ] })
            ] }),
            list2(s.mocks, "đề thi thử")
          ] })
        ] })
      ] });
    }
    const miss = Math.max(0, (s.total || 0) - s.done);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Bài học" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Bạn soạn lộ trình và nội dung từng bài học trong trình soạn, và xem trước như học viên ngay bên cạnh." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-stats", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Bài học trong lộ trình" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: s.total || 0 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Bài đã có nội dung" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: s.done })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Bài học chưa có nội dung" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: miss })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-card qtr-link st-promo", "data-tour-at": "course-soan", href: s.href, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("h3", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
            " Mở trình soạn bài học"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Bạn chọn bài, chọn phần rồi sửa từng câu. Nút Nhập nhiều câu giúp bạn dán nhanh từ handout Word hoặc Excel." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.chev })
      ] }),
      (s.list || []).length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Chọn bài để soạn" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-ul in", children: s.list.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: x.href, children: chuoi`Bài ${x.no}: ${x.title}` }),
          x.done ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-tag amb", children: "Chưa có nội dung" })
        ] }, iK)) })
      ] }) : null
    ] });
  }
  function mtIssues() {
    Qt.teamLoad();
    const open = Qt.TEAMISS.filter((x) => x.st !== "done"), done = Qt.TEAMISS.filter((x) => x.st === "done"), PD = A.pager("mt-done", done.slice().reverse(), { admin: true });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Sự cố Mentor báo" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Đây là các sự cố Mentor báo từ Cổng Mentor, như video lỗi, mạng yếu hay học viên vào nhầm phòng. Xử lý xong, bạn bấm Đã xử lý. Số đỏ trên menu là số sự cố chưa xử lý, tự cập nhật mỗi phút. Sự cố đã xử lý nằm ở cuối trang." })
      ] }) }),
      open.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card mt-iss", "data-tour-at": "mt-issues", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("h3", { children: [
          "Chưa xử lý ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag er-t-red", children: open.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("table", { className: "qtr-tbl", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: open.slice().reverse().map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "qtr-nowrap", children: Qt.mqTime(x.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: x.by }),
            x.room ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: Qt.mpRoomName(x.room) })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag", children: x.kind }),
            " ",
            x.text
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn sm", "data-a": "mtissdone", "data-id": x.id, children: "Đã xử lý" }) })
        ] }, iK)) }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("section", { className: "qtr-card mt-iss", "data-tour-at": "mt-issues", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Chưa có sự cố nào cần xử lý. Mentor báo ở Cổng Mentor thì hiện ở đây kèm số đỏ trên menu." }) }),
      done.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { className: "qtr-card", "data-pgl": "mt-done", open: !!(PD.used || !open.length), children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("summary", { children: chuoi`Sự cố đã xử lý (${done.length})` }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("table", { className: "qtr-tbl", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: PD.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "qtr-nowrap", children: Qt.mqTime(x.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x.by }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag", children: x.kind }),
            " ",
            x.text
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { className: "qtr-mute", children: [
            x.doneAt ? chuoi`Xử lý xong ${Qt.dtx(x.doneAt)}` : "Đã xử lý",
            x.doneBy && x.doneBy !== "Mentor" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
              chuoi`Người xử lý: ${x.doneBy}`
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mtissdone", "data-undo": "1", "data-id": x.id, children: "Mở lại" }) })
        ] }, iK)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: PD.html })
      ] }) : null
    ] });
  }
  function todoRows() {
    const row = (t, sub, href, btn, attr) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: t }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: sub })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-btn ghost sm", href, ...attr || {}, children: btn })
    ] }), cut = (t) => {
      t = String(t || "").trim();
      return t.length > 90 ? t.slice(0, 88) + "…" : t;
    };
    const od = (A.ordAdmin && A.ordAdmin.list() || []).filter((o) => o.st === "wait").sort((a, b) => (b.said ? 1 : 0) - (a.said ? 1 : 0) || a.at - b.at).slice(0, 3).map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react7.Fragment, { children: row(
      o.name + " · " + A.money(o.total),
      o.said ? "Học viên báo đã chuyển " + (o.more ? "nốt phần thiếu " : "") + "lúc " + Qt.dtx(o.said) : "Đặt đơn lúc " + Qt.dtx(o.at) + ", chưa báo đã chuyển",
      Qt.secHref("orders"),
      "Xem đơn",
      { "data-ordq": o.ref || o.id }
    ) }, iK));
    const is = Qt.TEAMISS.filter((x) => x.st !== "done").slice(-3).reverse().map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react7.Fragment, { children: row("Sự cố: " + x.kind, x.by + " báo lúc " + Qt.dtx(x.at) + ". " + cut(x.text), Qt.secHref("mtiss"), "Xử lý") }, iK));
    const rp = Qt.rpAll().filter((r) => r.status === "new").slice(-3).reverse().map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react7.Fragment, { children: row("Phản ánh: " + r.reason, Qt.dtx(r.at) + " · " + cut(r.where + (r.text ? ". " + r.text : "")), Qt.secHref("reports"), "Xử lý") }, iK));
    const rf = (A.ordAdmin ? A.ordAdmin.refunds() : []).slice(0, 3).map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react7.Fragment, { children: row(
      "Hoàn " + A.money(A.ordAdmin.gotOf(o)) + " cho " + o.name,
      "Đơn " + (o.ref || o.id) + " đã hủy" + (o.doneAt ? " lúc " + Qt.dtx(o.doneAt) : ""),
      Qt.secHref("orders"),
      "Xem đơn",
      { "data-ordq": o.ref || o.id }
    ) }, iK));
    const L = is.concat(rf, od, rp);
    return L.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-ul mb-ul qtr-now", children: L }) : null;
  }
  function todoCard() {
    const HR = { mqWait: "mentorq", mqAsk: "mentorq", refund: "orders" }, L = [["mqWait", Qt.mqN("wait")]].concat(
      ["orders", "refund", "mtiss", "reports"].map((id) => [id, Qt.TODO[id]()]),
      [["mqAsk", Qt.mqN("ask")]],
      ["consults", "baitap", "examregs"].map((id) => [id, Qt.TODO[id]()])
    ).filter((x) => x[1]);
    const O2 = A.ordAdmin ? (A.ordAdmin.fresh(), A.ordAdmin.state()) : {}, mqW = !!(A.mq && A.mq.api() && localStorage.getItem(A.mq.AKEY) && A.mq.srv() === "wait"), busy = O2.busy || mqW;
    const upd = O2.need || !O2.at && !busy ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", role: "status", children: busy ? "Đang cập nhật…" : chuoi`Cập nhật lúc ${A.mq.when(O2.at).slice(0, 5)}` }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "reload", disabled: !!busy, children: "Tải lại" })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "dash-todo", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Đang chờ xử lý" }),
        upd ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ra", children: upd }) : null
      ] }),
      O2.err ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "mq-err", role: "alert", children: chuoi`Chưa đọc được đơn chuyển khoản. ${O2.err}` }) : null,
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-stats qtr-todo", children: L.map(([id, n], iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "a",
          {
            className: "qtr-stat",
            href: Qt.secHref(HR[id] || id),
            ...id === "refund" ? { "data-ordf": "due" } : id === "orders" ? { "data-ordf": "wait" } : {},
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: Qt.TODO_N[id] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: n })
            ]
          },
          iK
        )) }),
        todoRows()
      ] }) : busy ? qtrBusy("Đang tải việc cần làm…") : O2.need ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Không có việc nào trong phần máy này đọc được." }) : O2.err ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Không có việc nào đang chờ." }),
      !O2.need && Qt.RP.err && A.zaloNum && A.zaloNum() ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: "Chưa đọc được phản ánh trên máy chủ. Phản ánh gửi qua Zalo thì bạn xem ở Zalo của trung tâm." }) : null,
      O2.need ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note warn qtr-need", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.info ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon.info(18) }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { children: [
          O2.bad ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé." }),
            " "
          ] }) : null,
          "Nhập mật khẩu máy chủ để máy này thấy đơn chuyển khoản, phản ánh, bài nộp và câu hỏi Mentor. ",
          keyAsk()
        ] }),
        keyForm()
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
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Tổng quan" }) }) }),
      todoCard(),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-cols", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "dash-draft", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Thay đổi chưa xuất bản" }),
            dr.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-tag amb", children: "Học viên chưa thấy" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-btn pri sm", href: Qt.secHref("publish"), children: "Xem các bước xuất bản" })
            ] }) : null
          ] }),
          dr.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-ul", children: dr.map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: Qt.enc(k, []), children: Qt.drName(k) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: (Qt.secOfKey(k) || {}).g || "" })
            ] }, iK)) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: chuoi`Bản nháp chỉ lưu trên máy này. ${localStorage.getItem(Qt.PK) !== "0" ? "App trên máy này đang hiển thị bản nháp." : "Bạn bật “Xem trước bản nháp” để xem trong app."}` })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Máy này không có bản nháp nào chờ xuất bản. Bản nháp ở máy khác không hiện ở đây." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Hoạt động gần đây" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-btn ghost sm", href: Qt.secHref("history"), children: "Xem tất cả" })
          ] }),
          log.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-ul", children: log.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: x.what }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: Qt.dtx(x.at) })
          ] }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Chưa có thay đổi nào." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-stats", "data-tour-at": "dash-stats", children: S.map((s, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-stat", href: s[2][0] === "#" ? s[2] : Qt.STUDIO_KEYS.includes(s[2]) ? Qt.studioHash(s[2], []) : Qt.enc(s[2], []), children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: s[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: s[1] })
      ] }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "dash-quick", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Đi nhanh tới" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-quick", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("h3", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
              " Việc hay gặp"
            ] }),
            Qt.VIEC().map((v, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: v[1], children: v[0] }, iK))
          ] }),
          Qt.SECTIONS.slice(1, -1).filter((g) => !g.hidden).map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("h3", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC[g.ic] }),
              " ",
              g.g
            ] }),
            g.items.filter(Qt.shown).map((s, iK2) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: Qt.secHref(s.id), children: s.name }, iK2))
          ] }, iK))
        ] })
      ] })
    ] });
  }
  function guides() {
    const L = (Array.isArray(Qt.W.ADMIN_GUIDES) ? Qt.W.ADMIN_GUIDES : []).filter((t) => t && t.on !== false && t.title);
    const P = A.ADMIN_TOUR_PAGES || {}, st = Qt.readJSON("itts-admtour-state", {}), seen = (pg) => !!((st.pages || {})[pg] || {}).done;
    const groups = [...new Set(L.map((t) => t.group || "Khác"))];
    const task = (t) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { className: "qtr-grp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: t.title }),
        t.tour && seen(t.tour) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-tag grn", children: "Đã xem hướng dẫn" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-cnt", children: chuoi`${(t.steps || []).length} bước` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-gbody", children: [
        t.when ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: t.when }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ol", { className: "qtr-ol", children: (t.steps || []).filter(Boolean).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: x }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-row", children: [
          t.tour && P[t.tour] && A.tour ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-a": "admtour", "data-pg": t.tour, children: "Chỉ tôi làm" }) : null,
          t.open ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", href: t.open, children: [
            "Mở trang ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.chev })
          ] }) : null
        ] })
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Hướng dẫn sử dụng" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Đây là những việc bạn hay làm, mỗi việc có các bước cụ thể. Nút “Chỉ tôi làm” mở đúng trang và hướng dẫn từng bước ngay trên đó. Muốn xem lại hướng dẫn của trang đang mở, bạn bấm nút Hướng dẫn trên thanh trên cùng." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ra", "data-tour-at": "gd-start", children: [
          A.tour ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "admtour", "data-pg": "main", children: "Xem lại tour chính" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "admtourreset", children: "Hiện lại mọi hướng dẫn" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card er-alert", "data-tour-at": "gd-limits", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Giới hạn hiện tại của bản này" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("ul", { className: "qtr-ol", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
            "Trang quản trị chưa có máy chủ riêng nên bản nháp và lịch sử thay đổi nằm trong trình duyệt đang dùng. Dữ liệu này sẽ mất nếu bạn xóa dữ liệu duyệt web hoặc đổi máy, nên ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: Qt.secHref("publish"), children: "tải bản sao lưu" }),
            " sau mỗi buổi làm việc."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: "Bạn chưa tự đưa nội dung lên app bằng một nút. Bạn tải file rồi gửi người phụ trách kỹ thuật." }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: chuoi`Ở mục Câu học viên hay vấp, bạn chỉ thấy những gì gửi từ trình duyệt này${Qt.APP_URL ? " (trang quản trị chạy riêng không thấy dữ liệu của app)" : ""}.` }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: "Đoạn nghe dùng giọng đọc của máy nếu chưa dán link file ghi âm." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { "data-tour-at": "gd-tasks", children: rong(
        groups.map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: g }) }),
          L.filter((t) => (t.group || "Khác") === g).map((x, iK2) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_react7.Fragment, { children: task(x) }, iK2))
        ] }, iK))
      ) || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Chưa có việc nào. Thêm ở thẻ Sửa sổ tay công việc." }) }) })
    ] });
  }
  function sotay(book, page6) {
    const PV = window.ITTS_PREVIEW_URL || "index.html";
    A.gbHref = (b, p) => "#/so-tay/" + b + (p ? "/" + encodeURIComponent(p) : "");
    const L = Array.isArray(Qt.W.GUIDEBOOK) ? Qt.W.GUIDEBOOK : [], i = L.findIndex((x) => x && x.id === page6);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Sổ tay bằng ảnh" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Có hai cuốn sổ tay với ảnh chụp từng màn hình. Cuốn học viên hiện ở menu Sổ tay hướng dẫn của app, cuốn quản trị dành cho nhân sự. Bạn sửa chữ ở thẻ Sửa nội dung." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost", href: i >= 0 ? Qt.enc("GUIDEBOOK", [i]) : Qt.enc("GUIDEBOOK", []), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
          chuoi` Sửa ${i >= 0 ? "trang này" : "nội dung"}`
        ] }) })
      ] }),
      A.gbHtml ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        import_html7.Html,
        {
          h: A.gbHtml({
            books: ["quan-tri", "hoc-vien"],
            book: book || "quan-tri",
            page: page6,
            q: A.gbQ || "",
            href: A.gbHref,
            open: (p) => p.book === "quan-tri" ? p.open : p.open ? PV + p.open : "",
            print: (b) => "huong-dan/index.html#" + b
          })
        }
      ) : null
    ] });
  }
  function xbKhoi(n) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-file", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "2. Xuất bản cho học viên" }),
      Qt.XB.err ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note warn", role: "alert", style: css("margin:8px 0 12px"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon.info(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: Qt.xbLoi(Qt.XB.err) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "Học viên thấy nội dung mới sau khoảng một phút, khi mở hoặc tải lại app." }),
      Qt.XB.err === "key" ? keyForm() : null,
      n || Qt.XB.err && Qt.XB.err !== "key" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-row", children: [
        n ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn pri", "data-a": "xuatban", disabled: !!Qt.XB.err, children: chuoi`Xuất bản ${n} mục đã sửa` }) : null,
        Qt.XB.err && Qt.XB.err !== "key" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn ghost", "data-a": "xbtai", children: "Thử lại" }) : null
      ] }) : null,
      Qt.XB.list && Qt.XB.list.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { style: css("margin-top:18px"), children: "Các lần xuất bản gần đây" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Đã sửa" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: Qt.XB.list.slice(0, 10).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: Qt.xbLuc(x.at) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
              x.note || "",
              x.by ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: x.by })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: i ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn sm ghost", "data-a": "xblai", "data-id": x.id, children: "Dùng lại" }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: "Đang dùng" }) })
          ] }, i)) })
        ] }) })
      ] }) : null
    ] });
  }
  function publish() {
    const dr = Qt.draftKeys(), m = Qt.merged(), MC = !!window.ITTS_MAY_CHU;
    if (MC && !Qt.XB.list && !Qt.XB.busy) Qt.xbTai();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Xuất bản & sao lưu" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "qtr-mute", children: [
          "Nội dung bạn lưu mới là bản nháp trên máy này. Học viên thấy sau khi ",
          MC ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: "bạn bấm Xuất bản" }) : Qt.techWho() ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: Qt.techWho() }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: "người phụ trách kỹ thuật" }),
          chuoi`${MC ? "" : " đưa file lên app"}.`
        ] })
      ] }) }),
      dr.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon.info(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: chuoi`Học viên chưa thấy ${dr.length} mục bạn đã sửa:` }),
          chuoi` ${dr.map(Qt.drName).join(", ")}. Các mục này chỉ có trên máy này, máy khác không thấy.`
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon.check(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "Không còn mục nào chờ xuất bản." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-preview", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "1. Xem trước" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "Bạn bật “Xem trước bản nháp” ở thanh trên rồi bấm “Mở app”. Chỉ app trên máy này dùng bản nháp, học viên khác chưa bị ảnh hưởng." })
      ] }),
      MC ? xbKhoi(dr.length) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-file", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "2. Tải file và nhờ đưa lên app" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("ol", { className: "qtr-ol", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: "Tải file nội dung bên dưới. File có mọi thứ bạn đã sửa trên máy này." }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
            "Gửi file cho ",
            Qt.techWho() ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: Qt.techWho() }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              "người quản lý trung tâm",
              A.zaloNum && A.zaloNum() ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                " (",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: chuoi`https://zalo.me/${A.zaloNum()}`, target: "_blank", rel: "noopener", children: "nhắn Zalo" }),
                ")"
              ] }) : null
            ] }),
            ", kèm lời nhắn “Nhờ đưa file này lên app”.",
            Qt.techWho() ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              " Quản lý ghi tên người đưa file lên app ở ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: Qt.secHref("CONTACT"), children: "Thông tin trung tâm" }),
              " để lần sau gửi thẳng."
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: "Khoảng 10 phút sau khi file được đưa lên, học viên mở app là thấy." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn pri", "data-a": "dlpub", children: "Tải file xuất bản" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn ghost", "data-a": "markpub", children: "Đánh dấu đã xuất bản" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: "Chỉ khi app đã được đăng lại, bạn mới bấm “Đánh dấu đã xuất bản”. Nút này chỉ tắt lời nhắc ở trang quản trị, không đưa nội dung tới học viên." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-backup", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "3. Sao lưu và khôi phục" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn ghost", "data-a": "backup", children: "Tải bản sao lưu (.json)" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "qtr-btn ghost", children: [
            "Nhập từ file sao lưu",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(O, { type: "file", accept: ".json,application/json", "data-a": "import", hidden: true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn ghost danger", "data-a": "dropdraft", children: "Bỏ toàn bộ bản nháp" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "qtr-help", children: [
          "Bản sao lưu có mọi nội dung bạn đã sửa so với nội dung gốc. Khi bạn nhập file, nội dung được đưa vào bản nháp để xem lại trước khi xuất bản. Chỉ muốn bỏ một lần lưu thì vào ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: Qt.secHref("history"), children: "Lịch sử thay đổi" }),
          "."
        ] })
      ] })
    ] });
  }
  function history() {
    const SN = Qt.snaps().map((x) => x.at), log = Qt.readJSON(Qt.LK, []).slice().reverse(), P = A.pager("log", log, { admin: true });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Lịch sử thay đổi" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "50 thao tác gần nhất trên máy này. Bấm Quay về bản trước để bỏ một lần lưu và mọi sửa đổi sau đó ở cùng mục." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", "data-pgl": "log", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Thời gian" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Thay đổi" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: rong(
            P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "qtr-nowrap", children: Qt.dtx(x.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
                x.what,
                x.by ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: x.by })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "act", children: x.snap && SN.includes(x.snap) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "backto", "data-at": x.snap, children: "Quay về bản trước" }) : null })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: 2, className: "qtr-empty", children: "Chưa có lần lưu nào trên trình duyệt này. Mỗi lần bấm Lưu khi sửa nội dung sẽ được ghi lại ở đây." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: P.html })
      ] })
    ] });
  }
  function rpNote() {
    if (Qt.RP.list && !Qt.RP.err) return null;
    const S = A.ordAdmin ? A.ordAdmin.state() : {};
    if (S.need)
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note warn qtr-need", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon.info(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { children: [
          S.bad ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé." }),
            " "
          ] }) : null,
          "Danh sách bên dưới mới chỉ có phản ánh trên máy này. Nhập mật khẩu máy chủ để thấy phản ánh học viên gửi từ máy của họ. ",
          keyAsk()
        ] }),
        keyForm()
      ] });
    if (!Qt.rpApi() || !Qt.RP.err) return Qt.RP.busy ? qtrBusy("Đang tải phản ánh…") : null;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note warn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon.info(18) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: /^(key|action)$/.test(Qt.RP.err) ? "Máy chủ bản cũ chưa nhận phản ánh. Danh sách và trạng thái bên dưới chỉ có trên máy này, phản ánh khác nằm ở Zalo của trung tâm." : "Chưa tải được phản ánh từ máy chủ. App tự thử lại sau ít phút." })
    ] });
  }
  function reports() {
    Qt.rpLoad();
    const all = Qt.rpAll().reverse(), cnt = (k) => all.filter((r) => r.status === k).length;
    const list2 = Qt.rpFilter === "all" ? all : all.filter((r) => r.status === Qt.rpFilter), P = A.pager("reports", list2, { admin: true, key: Qt.rpFilter });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Phản ánh của học viên" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: chuoi`Đây là phản ánh học viên gửi từ từng câu, hoạt động hoặc bài thi. Bạn bấm Sửa câu này để mở đúng chỗ. ${Qt.RP.list ? chuoi`Danh sách và trạng thái dùng chung cho mọi máy quản trị${all.some((r) => !r._s) ? ", trừ phản ánh ghi “Chỉ trên máy này”." : "."}` : ""}` })
        ] }),
        Qt.rpApi() && Qt.rpKey() ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", role: "status", children: Qt.RP.busy ? "Đang cập nhật…" : Qt.RP.at ? chuoi`Cập nhật lúc ${Qt.dtx(Qt.RP.at)}` : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "rpreload", disabled: !!Qt.RP.busy, children: "Tải lại" })
        ] }) : null
      ] }),
      rpNote(),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-chips", "data-tour-at": "rp-filter", role: "group", "aria-label": "Lọc theo trạng thái", children: [["all", "Tất cả", all.length]].concat(Qt.RST.map((x) => [x[0], x[1], cnt(x[0])])).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "qtr-chip", "data-a": "rpf", "data-f": x[0], "aria-pressed": Qt.rpFilter === x[0], children: [
        x[1],
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: x[2] })
      ] }, iK)) }),
      Qt.rpFilter !== "all" && all.length > list2.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "qtr-mute", role: "status", children: [
        "Đang lọc: ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: Qt.RST.find((x) => x[0] === Qt.rpFilter)[1] }),
        chuoi` · ${list2.length} trong ${all.length} phản ánh. `,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "rpf", "data-f": "all", children: "Xem tất cả" })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", "data-pgl": "reports", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "qtr-tbl xep qtr-rp", "data-tour-at": "rp-table", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Thời gian" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Vị trí" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Loại" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Mô tả của học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Trạng thái" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: rong(
            P.rows.map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "qtr-nowrap", children: Qt.dtx(r.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
                Qt.rpCourse(r) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "qtr-mute", children: Qt.rpCourse(r) }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {})
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: r.where }),
                r.q ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "qtr-mute", children: chuoi`Câu ${r.q}` })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: r.reason }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
                r.text ? r.text : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: "(không có)" }),
                r.name || r.phone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { className: "qtr-mute", children: [
                    chuoi`${r.name || "Học viên"} gửi`,
                    r.phone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                      " · ",
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: chuoi`https://zalo.me/${r.phone}`, target: "_blank", rel: "noopener", title: "Nhắn Zalo", children: r.phone })
                    ] }) : null
                  ] })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Chon, { className: "qtr-in qtr-st", "data-rp": r.id, "aria-label": "Trạng thái", children: Qt.RST.map((x, iK2) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Muc, { value: x[0], selected: !!(r.status === x[0]), children: x[1] }, iK2)) }),
                r.by && r.status !== "new" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "qtr-mute", children: r.by })
                ] }) : null,
                Qt.RP.list && !r._s ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "qtr-mute", children: "Chỉ trên máy này" })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ra", children: [
                Qt.rpEdit(r) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", "data-rpgo": r.id, href: Qt.rpEdit(r), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
                  " Sửa câu này"
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", href: Qt.appHref(r.link || ""), ...Qt.appTarget, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.ext }),
                  " Xem trong app"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "qtr-btn ghost sm danger", "data-a": "rpdel", "data-id": r.id, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.trash }),
                  " Xóa"
                ] })
              ] }) })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: 6, className: "qtr-empty", children: all.length ? Qt.rpFilter === "new" ? "Không có phản ánh mới. Các phản ánh đã xử lý nằm ở bộ lọc khác." : "Không có phản ánh nào ở trạng thái này." : "Chưa có phản ánh nào. Khi học viên bấm nút “Phản ánh” ở một câu trong app, phản ánh sẽ hiện ở đây." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: P.html })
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
    const pct = (v) => v == null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: "không chấm" }) : chuoi`${Math.round(v * 100)}%`;
    const sec = (v) => v >= 60 ? A.fmt(Math.round(v)) : Math.round(v) + " giây";
    const src = (kd) => kd[0] === "l" ? "Bài học" : "Luyện tập";
    const look = (o) => o.slow && o.acc != null && o.acc < 0.7 ? ["amb", "Lâu và hay sai", "Đề có thể khó hiểu hoặc đáp án gây tranh cãi. Đọc lại đề, đáp án, thêm giải thích."] : o.rushy ? ["amb", "Hay làm vội", "Học viên chọn nhanh rồi sai. Cân nhắc thêm gợi ý hoặc nhắc đọc kỹ."] : o.acc != null && o.acc < 0.6 ? ["amb", "Hay sai", "Kiểm tra đáp án đúng, câu nhiễu có quá giống đáp án không."] : o.slow ? ["amb", "Lâu hơn dự kiến", "Nội dung dài hoặc hướng dẫn chưa rõ. Cân nhắc rút gọn, chia nhỏ."] : ["grn", "Ổn", ""];
    const tag3 = (o) => {
      const l = look(o);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: chuoi`qtr-tag ${l[0]}`, title: l[2] ? l[2] : void 0, children: l[1] });
    };
    const kinds = S.kinds.filter((k) => k.enough).sort((a, b) => (b.Rk || 0) - (a.Rk || 0));
    const kindRows = rong(
      kinds.map((k, iK) => {
        const L = V.filter((s) => s.kd === k.kd);
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: k.name }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: src(k.kd) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: k.n }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: sec(med(L.map((s) => s.t))) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x(k.Rk) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: pct(k.acc) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "qtr-nowrap", children: tag3(k) })
        ] }, iK);
      })
    );
    const where = (k) => {
      const p = k.split(":");
      if (p[0] === "l") {
        const si = Qt.W.VSTEP_SESSIONS.findIndex((x2) => x2.id === p[1]), ses = Qt.W.VSTEP_SESSIONS[si];
        return ses ? {
          w: `Bài ${ses.no} · Phần ${+p[2] + 1} · ${A.sttMan && ses.parts[p[2]] ? "Câu " + A.sttMan(ses.parts[p[2]], parseInt(p[3], 10), +p[3].split(".")[1] || 0) : ""}`,
          ed: `#/soan/khoa-hoc/${A.MAIN_COURSE || "vstep-b1"}/${si}/${p[2]}/${parseInt(p[3], 10)}`,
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
      acts.map((a, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { style: css("min-width:220px"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: a.w.w }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "qtr-mute", children: P.label(a.kd) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: a.L.length }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: sec(a.t) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x(a.r) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: pct(a.acc) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { style: css("min-width:220px"), children: [
          tag3(a),
          look(a)[2] ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "qtr-mute", children: look(a)[2] })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost sm", href: a.w.ed, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
            " Sửa nội dung"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-ib", href: Qt.appHref(a.w.app), ...Qt.appTarget, "aria-label": "Xem trong app", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.ext }) })
        ] }) })
      ] }, iK))
    );
    const tbl = (head, rows, empty) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "qtr-tbl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: head.map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: h === "" ? "act" : void 0, children: h || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Thao tác" }) }, iK)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: rows || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: head.length, className: "qtr-empty", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: empty }) }) }) })
    ] }) });
    const tiles = [
      ["Lượt làm đã ghi nhận", V.length],
      ["Câu nên xem lại", flagged],
      ["Dạng câu học viên làm lâu", kinds.filter((k) => k.slow).length]
    ];
    const banner = sample ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card er-alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-tag amb", children: "Số liệu mẫu" }),
      chuoi` Vì chưa đủ lượt làm thật, bảng dưới đang dùng số liệu mẫu để bạn làm quen. Nút Sửa nội dung vẫn mở đúng câu thật. ${realS.need < 15 ? chuoi`Trên máy này đã có ${15 - realS.need}/15 lượt làm thật.` : ""} Khi app có máy chủ, số liệu của mọi học viên sẽ thay vào đây.`
    ] }) : null;
    const tech = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { className: "qtr-card qtr-grp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "Cách tính số liệu (dành cho kỹ thuật)" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-help", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "App đo thời gian học viên thật sự thao tác trên mỗi trang bài học và mỗi câu Luyện nhanh, Luyện dạng (không tính lúc rời tab, đứng yên quá lâu; tải lại trang thì cộng tiếp). “So với dự kiến” = thời gian thật chia thời gian ước theo độ dài nội dung. Học viên không thấy đồng hồ, chỉ nhận gợi ý bằng lời." }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "“Lâu hơn dự kiến”: trung vị chậm hơn 1,6 lần nhịp chung (và hơn 1,3 lần dự kiến). Cần ít nhất 15 lượt chung và 5 lượt cùng dạng. “Làm vội”: trả lời dưới 1/3 thời gian dự kiến mà sai, từ 3 lần trở lên." }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: chuoi`Bản demo chưa có máy chủ nên chỉ đọc được số liệu của trình duyệt này${Qt.APP_URL ? " (trang quản trị chạy riêng không thấy số liệu của app)" : ""}. Cần backend: gửi lượt đo về máy chủ, gộp nhiều học viên, lấy trung vị của mọi học viên làm mốc cho từng câu. Xem docs/02-ghi-chu-tinh-nang.md, mục Nhịp học.` })
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Câu học viên hay vấp" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Đây là những câu học viên làm lâu bất thường hoặc hay sai. Bạn dựa vào đó để sửa đề, thêm gợi ý hoặc giải thích rõ hơn." })
      ] }) }),
      banner,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-stats", children: tiles.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-stat", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: t[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: t[1] })
      ] }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Câu nên xem lại trước" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: "Xếp từ đáng xem nhất, kèm gợi ý nên sửa gì." }),
        tbl(["Vị trí", "Lượt làm", "Thời gian thường mất", "So với dự kiến", "Tỉ lệ đúng", "Nhận xét", ""], actRows, "Chưa có lượt làm nào.")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Theo dạng câu" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: "Dạng câu nào cả lớp làm lâu hoặc hay sai, để xem lại cách ra đề của cả template." }),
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
    const list2 = Qt.csFilter === "all" ? all : all.filter((r) => r.status === Qt.csFilter), P = A.pager("consults", list2, { admin: true, key: Qt.csFilter });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Yêu cầu tư vấn" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: chuoi`Khi học viên chọn “${(Qt.W.CONSULT || {}).title || "Hỏi tư vấn trước"}” trong app, yêu cầu sẽ hiện ở đây. Dòng ghi "Qua Zalo" là học viên đã mở Zalo của trung tâm để nhắn trực tiếp. Dòng có số điện thoại là học viên chờ trung tâm gọi lại. Liên hệ xong, bạn đổi trạng thái để dễ theo dõi. Bản demo chưa có máy chủ nên bạn chỉ thấy yêu cầu gửi từ trình duyệt này${Qt.APP_URL ? " (trang quản trị chạy riêng không thấy dữ liệu của app)" : ""}.` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "qtr-btn ghost", href: Qt.secHref("CONSULT"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.edit }),
          " Sửa chữ, bật tắt"
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-chips", "data-tour-at": "cs-filter", role: "group", "aria-label": "Lọc theo trạng thái", children: [["all", "Tất cả", all.length]].concat(Qt.CST.map((x) => [x[0], x[1], cnt(x[0])])).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "qtr-chip", "data-a": "csf", "data-f": x[0], "aria-pressed": Qt.csFilter === x[0], children: [
        x[1],
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: x[2] })
      ] }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", "data-pgl": "consults", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "qtr-tbl", "data-tour-at": "cs-table", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Gửi lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Đang xem" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Muốn hỏi" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: "Trạng thái" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children: rong(
            P.rows.map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "qtr-nowrap", children: Qt.dtx(r.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: r.name || "" }),
                r.via === "zalo" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  r.name ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: "Qua Zalo" })
                ] }) : null,
                r.phone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-mute", href: chuoi`tel:${r.phone}`, children: r.phone })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: r.topic || "" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { style: css("white-space:pre-line"), children: r.note ? r.note : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: "(không ghi)" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Chon, { className: "qtr-in qtr-st", "data-cs": r.id, "aria-label": "Trạng thái", children: Qt.CST.map((x, iK2) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Muc, { value: x[0], selected: !!(r.status === x[0]), children: x[1] }, iK2)) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-ib danger", "data-a": "csdel", "data-id": r.id, "aria-label": "Xóa yêu cầu", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: Qt.IC.trash }) }) }) })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: 6, className: "qtr-empty", children: all.length ? Qt.csFilter === "new" ? "Không có yêu cầu mới. Các yêu cầu đã liên hệ nằm ở bộ lọc khác." : "Không có yêu cầu nào ở trạng thái này." : chuoi`Chưa có yêu cầu tư vấn nào. Khi học viên chọn “${(Qt.W.CONSULT || {}).title || "Hỏi tư vấn trước"}” trong app, yêu cầu sẽ hiện ở đây.` }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: P.html })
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
    Qt.KEYS.forEach((k) => walk(k, [], Qt.W[k]));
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
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        (a ? "…" : "") + s.slice(a, i),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("mark", { children: s.slice(i, i + nq.length) }),
        s.slice(i + nq.length, i + nq.length + 80),
        s.length > i + nq.length + 80 ? "…" : ""
      ] });
    };
    const pages = [], seen = {};
    const addPg = (id, label, old) => {
      const sc = Qt.SEC[id];
      if (!sc || seen[id]) return;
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
      Qt.VIEC().filter((v) => [v[0]].concat(v[3]).some((n) => Qt.norm(n).includes(nq) || nq.length > 4 && nq.includes(Qt.norm(n)))).reverse().forEach((v) => pages.unshift({ href: v[1], where: v[2], name: v[0] }));
    Qt.modIds().forEach((mid) => {
      if (Qt.norm(Qt.modName(mid)).includes(nq))
        pages.push({ href: "#/module/" + encodeURIComponent(mid), where: "Nội dung học › Module", name: Qt.modName(mid) });
    });
    const dg = Qt.q.replace(/\D/g, ""), hit = (t) => Qt.norm(t).includes(nq) || dg.length >= 4 && String(t).replace(/\D/g, "").includes(dg), ppl = [];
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
    const pplHtml = ppl.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "qtr-res-h", children: "Học viên, đơn" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-res", children: ppl.slice(0, 20).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { href: Qt.secHref(x[0]), "data-ordq": x[3] ? x[3] : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: Qt.SEC[x[0]].name }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
          hl(x[1]),
          x[2] ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: String(x[2]).slice(0, 80) })
          ] }) : null
        ] })
      ] }) }, iK)) })
    ] }) : null;
    const pgHtml = pages.length && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card flush", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "qtr-res-h", children: "Trang" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-res", children: pages.slice(0, 12).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { href: x.href, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: x.where }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
          hl(x.name),
          x.old ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
              "(tên cũ: ",
              hl(x.old),
              ")"
            ] })
          ] }) : null
        ] })
      ] }) }, iK)) })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: chuoi`Kết quả tìm “${Qt.q}”` }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "qtr-mute", children: [
          A.ordAdmin && A.ordAdmin.state().need && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            "Chưa tìm trong đơn chuyển khoản vì máy này chưa nhập mật khẩu máy chủ. ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: Qt.secHref("orders"), children: "Nhập mật khẩu" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {})
          ] }) : null,
          chuoi`${ppl.length ? chuoi`${ppl.length} học viên, đơn; ` : ""}${pages.length ? chuoi`${pages.length} trang, ` : ""}${out.length >= 80 ? "hơn 80" : out.length} kết quả trong nội dung.`
        ] })
      ] }) }),
      pplHtml,
      pgHtml,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "qtr-res", children: rong(
        out.map(([k, p, s], iK) => {
          const t = target(k, p), hs = [Qt.STUDIO_KEYS.includes(k) ? Qt.studioHash(k, p) : Qt.enc(k, t), s].join("|");
          if (dup[hs]) return null;
          dup[hs] = 1;
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { href: Qt.STUDIO_KEYS.includes(k) ? Qt.studioHash(k, p) : Qt.enc(k, t), "data-hl": Qt.q, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
              Qt.KEY_NAME[k] || k,
              t.map((x, i) => " › " + Qt.crumbLabel(k, t, i)).join("")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: hl(s) })
          ] }) }, iK);
        })
      ) || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("li", { className: "qtr-empty", children: "Không có trong nội dung bài." }) }) })
    ] });
  }

  // man/quan-tri/khung.tsx
  var import_react8 = __toESM(require_react());
  var import_html8 = __toESM(require_html());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  function nav() {
    const dk = Qt.dirtyKeys(), drk = Qt.draftKeys();
    return Qt.SECTIONS.filter((g) => !g.hidden).map((g, gi) => {
      let nrSum = 0, chSum = 0;
      const items = rong(
        g.items.filter(Qt.shown).map((s, iK) => {
          const mn = s.id === "mentorq" && Qt.PORTAL && A.mq ? Qt.mpNavN() : null, nr = Qt.TODO[s.id] ? Qt.TODO[s.id]() + (s.id === "orders" ? Qt.TODO.refund() : 0) : mn ? mn.w : 0;
          const ch = [
            "orders",
            "moban",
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
          return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_react8.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { href: Qt.secHref(s.id), "data-tour-at": chuoi`m-${s.id}`, className: chuoi`qtr-ni${on ? " on" : ""}`, "aria-current": on ? "page" : void 0, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC[s.ic || g.ic] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: s.name }),
              ch ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { className: "qtr-dot", title: "Có thay đổi chưa xuất bản" }) : null,
              nr ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { className: "qtr-badge", title: mn ? mn.t : Qt.TODO_N[s.id] || "", children: nr }) : null
            ] }),
            mn ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "a",
              {
                href: Qt.secHref("mentorq", "tin-nhan"),
                "data-tour-at": "m-asks",
                className: chuoi`qtr-ni${Qt.mqMsg() ? " on" : ""}`,
                "aria-current": Qt.mqMsg() ? "page" : void 0,
                children: [
                  A.icon && A.icon.chat ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.chat(18) }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Tin nhắn hỏi" }),
                  mn.a ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { className: "qtr-badge", title: mn.t, children: mn.a }) : null
                ]
              }
            ) : null
          ] }, iK);
        })
      );
      if (!gi || g.items.filter(Qt.shown).length === 1)
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-g qtr-g0", children: items }, gi);
      const open = Qt.navOpenG(g);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: chuoi`qtr-g${open ? " open" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "qtr-gh", "data-a": "navg", "data-g": g.g, "aria-expanded": open, "data-tour-at": chuoi`g-${gi}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC[g.ic] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: g.g }),
          !open && nrSum ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { className: "qtr-badge", children: nrSum }) : null,
          !open && chSum ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { className: "qtr-dot", title: "Có thay đổi chưa xuất bản" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-gi", children: items })
      ] }, gi);
    });
  }
  function shell(main, trang = trangDang()) {
    if (Qt.PORTAL) return portalShell(main);
    if (Qt.EMBED)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-main", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Ruot,
        {
          trang,
          dau: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-embh", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { id: "qtr-emb-st", role: "status", className: Qt.embCls(), children: Qt.embTx() }) }),
          children: main
        }
      ) });
    const dk = Qt.dirtyKeys(), cx = trang === "tim" ? null : Qt.dauThe, note = cx && cx.tabs && cx.tabs[cx.act] && Qt.MOD_NOTE[cx.tabs[cx.act][2]], dau = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /^e\//.test(Qt.route) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.rpPin() }) : null,
      cx ? tabHead(cx) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("aside", { className: "qtr-side", id: "qtr-side", "data-tour-at": "nav", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-brand", href: Qt.secHref("dash"), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("img", { src: "assets/logo.png", alt: "The Tutors, về Tổng quan", width: 320, height: 164 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("nav", { "aria-label": "Mục quản trị", children: nav() }),
        A.auth && A.auth.isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "qtr-ni qtr-out-m", "data-a": "admlogout", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.logout }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Đăng xuất" })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-scrim", "data-a": "menu" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("header", { className: "qtr-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-ib qtr-menu", "data-a": "menu", "data-tour-at": "nav", "aria-label": "Mở menu", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.menu }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "qtr-search", "data-tour-at": "search", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.search }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
          Qt.APP_URL ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "qtr-prev", "data-tour-at": "preview", title: "Bật để app trên máy này dùng bản nháp", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O, { type: "checkbox", "data-a": "preview", checked: !!(localStorage.getItem(Qt.PK) !== "0") }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Xem trước bản nháp" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-s-m", children: "Bản nháp" })
          ] }),
          Qt.draftKeys().length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn pri", href: Qt.secHref("publish"), title: "Nội dung đã lưu nháp, học viên chưa thấy. Bấm để xem các bước đưa lên app", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Bản nháp" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: Qt.draftKeys().length })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost", "data-tour-at": "openapp", href: Qt.appHref(""), ...Qt.appTarget, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.ext }),
            " Mở app"
          ] }),
          A.admTourBtn ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.admTourBtn() }) : null,
          A.auth && A.auth.isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "qtr-btn ghost qtr-out", "data-a": "admlogout", title: "Đăng xuất tài khoản quản trị trên tab này", "aria-label": "Đăng xuất", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.logout }),
            " Đăng xuất"
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Ruot, { trang, dau, cuoi: note ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: note }) : null, children: main }),
        dk.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-save", "data-tour-at": "savebar", role: "region", "aria-label": "Thay đổi chưa lưu", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: dk.length }),
            chuoi` mục có thay đổi chưa lưu: ${dk.map((k) => Qt.KEY_NAME[k] || k).join(", ")}`
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "qtr-btn ghost", "data-a": "revert", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.undo }),
              " Hoàn tác"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn pri", "data-a": "save", children: "Lưu thay đổi" })
          ] })
        ] }) : null
      ] })
    ] });
  }
  function admLogin() {
    const T = A.UI_TEXT || {};
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "mp-login", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("form", { className: "mp-login-card", "data-admform": "", noValidate: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", className: "mp-logo", width: 320, height: 164 }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "eyebrow", children: "Dành cho nhân sự trung tâm" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Trang quản trị" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Đăng nhập tài khoản quản trị để sửa nội dung, giá, Mentor và theo dõi học viên." }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "qtr-f", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Tài khoản" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O, { id: "adm-u", className: "qtr-in", autoComplete: "username", spellCheck: false })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "qtr-f", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Mật khẩu" }),
        pwBox(/* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O, { id: "adm-p", className: "qtr-in", type: "password", autoComplete: "current-password" }))
      ] }),
      Qt.ADMERR ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "mq-err", role: "alert", children: Qt.ADMERR }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn pri mp-go", type: "submit", children: "Đăng nhập" }),
      T.admLoginHint && !A.auth.adminSafe() ? A.demoHint(T.admLoginHint, ["#adm-u", "#adm-p"]) || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute mp-small", children: T.admLoginHint }) : null
    ] }) });
  }

  // man/quan-tri/bai-nop.tsx
  var import_html9 = __toESM(require_html());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var Bai = qua("baiQt");
  function gate() {
    if (!Bai.PORTAL && (!Bai.key() || Bai.X.err === "key"))
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "qtr-card", style: css("max-width:560px"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: "Nhập mật khẩu máy chủ để xem bài nộp" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Bai.U().keyHint }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { "data-hwaform": "key", className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: "vh", htmlFor: "hwa-key", children: "Mật khẩu máy chủ" }),
          pwBox(/* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { id: "hwa-key", className: "qtr-in", type: "password", autoComplete: "off", placeholder: "Mật khẩu máy chủ" }), "max-width:280px"),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "qtr-btn pri", children: "Mở" })
        ] }),
        Bai.X.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mq-err", role: "alert", children: "Mật khẩu chưa đúng." }) : null
      ] });
    if (Bai.X.list) return null;
    Bai.load();
    return Bai.X.err ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: Bai.PORTAL && Bai.X.err === "key" ? "Tài khoản dùng thử không xem được bài của học viên. Đăng nhập bằng mã riêng của bạn." : Bai.errText({ error: Bai.X.err }) }),
      Bai.PORTAL && Bai.X.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "qtr-btn", "data-a": "mplogout", children: "Đăng xuất để vào bằng mã riêng" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hwa": "reload", children: "Thử lại" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải bài nộp…") });
  }
  function tag(x) {
    const [, c, t] = x.k === "d" ? ["", "grn", "Đã nhận"] : Bai.H.state(x);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: chuoi`tag er-t-${c}`, children: t });
  }
  function table2() {
    const q = Bai.X.q.trim().toLowerCase(), D = Bai.X.f === "docs", M = Bai.X.list.filter((x) => Bai.inF(x, Bai.X.f) && (!q || [x.name, x.tt, x.bt, Bai.cname(x.cid)].join(" ").toLowerCase().includes(q)));
    if (Bai.X.f === "sent") M.reverse();
    const R = A.pager("hwa", M, { admin: true, key: Bai.X.f + "|" + q });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "qtr-card flush", "data-pgl": "hwa", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng bài nộp, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("table", { className: "qtr-tbl afa-tb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Học viên" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: D ? "Tài liệu" : "Bài" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Bài học" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Lúc" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Trạng thái" }),
          D ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("tbody", { children: rong(
          R.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: x.name }),
              x.demo ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag", children: "Tài khoản mẫu" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { "data-l": D ? "Tài liệu" : "Bài", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
              x.tt,
              x.n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "qtr-mute", children: chuoi`· nộp lần ${x.n}` })
              ] }) : null
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("td", { "data-l": "Bài học", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: Bai.cname(x.cid) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "qtr-mute", children: x.bt })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { "data-l": "Lúc", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: Bai.H.when(x.at) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { "data-l": "Trạng thái", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
              tag(x),
              x.gat && x.sc != null ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: chuoi`${Bai.H.num(x.sc)}/${Bai.H.num(x.max)}` })
              ] }) : null
            ] }) }),
            D ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: chuoi`qtr-btn ${x.gat ? "ghost" : "pri"} sm`, "data-hwa": "open", "data-id": x.id, children: x.gat ? "Xem, sửa điểm" : "Chấm bài" }) })
          ] }, iK))
        ) || /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { colSpan: 6, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute", children: q ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: "Không có kết quả phù hợp." }) : Bai.X.f === "sent" ? Bai.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: "Chưa có bài nào chờ chấm. Bài thầy giao do quản trị soạn ở từng bài học. Muốn giao thêm, bạn gửi đề bài cho quản trị nhé." }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          "Chưa có bài nào chờ chấm. Muốn giao bài thì mở ",
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { href: Bai.goTask(), "data-hwa": "soan", children: "thẻ Bài thầy giao trong trình soạn" }),
          ", chọn đúng khóa và bài học."
        ] }) : D ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: "Chưa có học viên nào nhận tài liệu." }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: "Chưa có bài nào ở mục này." }) }) }) }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: R.html })
    ] });
  }
  function panel(x) {
    const t = Bai.task(x), D = Bai.X.d, i = Bai.X.list.filter((y) => Bai.inF(y, "sent") && y.id !== x.id).length;
    const same = Bai.X.list.filter((y) => y.who === x.who).length;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hwa": "back", style: css("margin-bottom:10px"), children: "Về danh sách" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { children: x.tt }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "qtr-mute", children: [
          [x.name, Bai.cname(x.cid), x.bt, "nộp lúc " + Bai.H.when(x.at) + (x.n > 1 ? " (lần " + x.n + ")" : "")].filter(Boolean).join(" · "),
          " ",
          tag(x)
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "hwa-two", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "qtr-card", children: [
          x.de || t && t.text ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: "Đề bài" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "hw-text hwa-de", children: x.de || t.text })
          ] }) : null,
          t && t.url && Bai.H.safe(t.url) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { href: Bai.H.safe(t.url), target: "_blank", rel: "noopener noreferrer", children: "Mở link đề bài" }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: "Bài làm" }),
          x.text ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "hw-text hwa-w", children: x.text }) : null,
          x.link ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { href: Bai.H.safe(x.link), target: "_blank", rel: "noopener noreferrer", children: x.link }) }) : null,
          x.img ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "hw-imgs", id: "hwa-imgs" }) : null,
          (x.old || []).length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("details", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("summary", { children: "Các lần chấm trước" }),
            x.old.map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "hw-text", children: [
              o.sc != null ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: chuoi`${Bai.H.num(o.sc)}/${Bai.H.num(o.max)}` }),
                " · "
              ] }) : null,
              chuoi`${o.by || ""} · ${Bai.H.when(o.gat)}${o.note ? chuoi`
${o.note}` : ""}${o.text || o.link ? chuoi`
Bài nộp lần đó:
${[o.text, o.link].filter(Boolean).join("\n")}` : ""}`
            ] }, iK))
          ] }) : null,
          Bai.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("details", { className: "hwa-del", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("summary", { children: "Xóa theo yêu cầu của học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute", children: chuoi`Xóa hẳn khỏi máy chủ, kể cả ảnh, không lấy lại được. Học viên từng nộp ở máy khác thì tìm theo tên để xóa thêm, vì mỗi máy là một mã riêng (mã này: ${x.who || ""}).` }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-ra", style: css("justify-content:flex-start"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: chuoi`qtr-btn ${Bai.X.xoa === "mot" ? "danger" : "ghost"} sm`, "data-hwa": "del", children: Bai.X.xoa === "mot" ? "Bấm lần nữa để xóa hẳn" : "Xóa bài này" }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: chuoi`qtr-btn ${Bai.X.xoa === "het" ? "danger" : "ghost"} sm`, "data-hwa": "del", "data-all": "1", children: Bai.X.xoa === "het" ? "Bấm lần nữa để xóa hẳn" : chuoi`Xóa hết ${same} mục của ${x.name}` })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { className: "qtr-card", "data-hwaform": "grade", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: "Chấm bài" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { htmlFor: "hwa-sc", children: chuoi`Điểm (thang ${Bai.H.num(D.max)})` }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { id: "hwa-sc", className: "qtr-in", inputMode: "decimal", autoComplete: "off", "data-hwaf": "sc", value: D.sc, style: css("max-width:140px") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { htmlFor: "hwa-note", children: "Nhận xét cho học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { type: "checkbox", "data-hwaf": "again", checked: !!D.again }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "Cho học viên sửa và nộp lại" })
          ] }),
          Bai.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { htmlFor: "hwa-by", children: "Tên người chấm học viên thấy" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { id: "hwa-by", className: "qtr-in", maxLength: 60, "data-hwaf": "by", value: D.by, placeholder: "The Tutors" })
          ] }),
          Bai.X.fe ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mq-err", role: "alert", children: Bai.X.fe }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-ra", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "qtr-btn pri", type: "submit", children: "Lưu điểm" }),
            i ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "qtr-mute", children: chuoi`Còn ${i} bài chờ chấm` }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute", children: "Đang mở trang thì học viên thấy sau khoảng một phút, không thì thấy khi mở lại app." })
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
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-ph", "data-tour-at": "hw-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { children: "Bài học viên nộp" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute", children: "Bài thầy giao ở cuối mỗi bài học: xem bài, chấm điểm, nhận xét. Điểm và nhận xét hiện ở trang cuối bài học của học viên." })
        ] }),
        Bai.X.list && !g ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hwa": "reload", children: "Tải lại" }) }) : null
      ] }),
      g || /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc theo trạng thái", children: Bai.FIL.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "qtr-chip", "aria-pressed": Bai.X.f === k, "data-hwa": "f", "data-v": k, children: [
          t,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: Bai.X.list.filter((y) => Bai.inF(y, k)).length })
        ] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-ra", style: css("margin:12px 0;justify-content:flex-start"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: "vh", htmlFor: "hwa-q", children: "Tìm" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { id: "hwa-tb", children: table2() })
      ] })
    ] });
  }

  // man/quan-tri/dang-ky-thi.tsx
  var import_react9 = __toESM(require_react());
  var import_html10 = __toESM(require_html());
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var Thi = qua("thiQt");
  function tag2(id) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: chuoi`tag er-t-${Thi.st(id).tone}`, children: Thi.name(Thi.st(id)) });
  }
  function okTag(r) {
    return r.status === "agree" && r.ok ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag er-t-grn", children: "Học viên đã đồng ý" })
    ] }) : null;
  }
  function keyCard(at) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card", "data-tour-at": at, style: css("max-width:560px"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Nhập mật khẩu máy chủ để xem đăng ký thi" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html10.Html, { h: Thi.U().keyHint }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("form", { "data-eraform": "key", className: "qtr-ra", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "vh", htmlFor: "era-key", children: "Mật khẩu máy chủ" }),
        pwBox(/* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { id: "era-key", className: "qtr-in", type: "password", autoComplete: "off", placeholder: "Mật khẩu máy chủ" }), "max-width:280px"),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { className: "qtr-btn pri", children: "Mở" })
      ] }),
      Thi.X.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "mq-err", role: "alert", children: Thi.errText("key") }) : null
    ] });
  }
  function page2(id) {
    if (id) return one(id);
    Thi.X.ed = null;
    Thi.X.id = Thi.X.no = "";
    const H = Thi.U().secHref, need = !Thi.key() || Thi.X.err === "key", L = Thi.list();
    if (!need && !Thi.X.list && !Thi.X.err) Thi.load(true);
    else if (!need) Thi.load();
    const head = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ph", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { children: "Đăng ký thi" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: "Học viên gửi thông tin và tuần muốn thi. Bạn tìm lịch, gọi hoặc nhắn Zalo cho học viên, chốt xong thì ghi nơi thi, ngày thi vào đây để học viên thấy trong app." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ra", "data-tour-at": "er-links", children: [
        need ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-era": "reload", children: "Tải lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "qtr-btn ghost", href: H("EXAM_CENTERS"), children: "Đơn vị tổ chức thi" })
      ] })
    ] });
    const chips = [["open", "Đang xử lý"]].concat(
      Thi.ST().map((s) => [s.id, Thi.name(s)]),
      [["all", "Tất cả"]]
    );
    const M = L.filter((r) => Thi.inF(r, Thi.X.f) && Thi.hit(r, Thi.X.q)), P = A.pager("examregs", M, { admin: true, key: Thi.X.f + Thi.X.q });
    const row = (r) => {
      const i = r.info || {}, d = r.date ? Thi.days(r.date) : null, fixed = r.date && ["agree", "registered", "scored"].includes(r.status);
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { "data-l": "Gửi lúc", className: "qtr-nowrap", children: Thi.U().dtx(r.at) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("td", { "data-l": "Học viên", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: i.fullName || "" }),
          r.local || r.demo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag t-gray", children: "Mẫu" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "qtr-mute", children: i.phone || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("td", { "data-l": "Kỳ thi", children: [
          r.exam,
          r.level ? chuoi` ${r.level}` : "",
          r.test ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "qtr-mute", children: r.test })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { "data-l": fixed ? "Đã chốt" : "Muốn thi", children: fixed ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: A.regDmy(r.date) }),
          d >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "qtr-mute", children: chuoi`còn ${d} ngày` })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "qtr-mute", children: r.place })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          A.regWant(r, true),
          " ",
          A.regSoon(r) && Thi.WAIT.includes(r.status) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag er-t-red", children: "Gấp" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("small", { className: "qtr-mute", children: [
            r.city || "",
            r.need ? chuoi` · cần chứng chỉ trước ${A.regDmy(r.need)}` : ""
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("td", { "data-l": "Trạng thái", children: [
          tag2(r.status),
          okTag(r),
          r.by ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "qtr-mute", children: r.by })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "qtr-btn ghost sm", href: H("examregs", r.id), children: "Mở" }) })
      ] });
    };
    const wait = !need && !Thi.X.list && !Thi.X.err;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      head,
      need ? L.length ? keyCard() : keyCard("er-filter") : Thi.X.err ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "mq-err", role: "alert", children: Thi.errText(Thi.X.err) }) }) : null,
      need && !L.length ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-chips", "data-tour-at": "er-filter", role: "group", "aria-label": "Lọc theo trạng thái", children: [
          chips.map(([f, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: "qtr-chip", "data-era": "f", "data-v": f, "aria-pressed": Thi.X.f === f, children: [
            t,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: L.filter((r) => Thi.inF(r, f)).length })
          ] }, iK)),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "vh", htmlFor: "era-q", children: "Tìm đăng ký" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { id: "era-q", className: "qtr-in", "data-eraq": "", placeholder: "Tìm tên, số điện thoại", value: Thi.X.q, style: css("max-width:240px") })
        ] }),
        wait ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải đăng ký thi…") }) : M.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card flush", "data-pgl": "examregs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("table", { className: "qtr-tbl xep", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Gửi lúc" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Học viên" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Kỳ thi" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Lịch thi" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Trạng thái" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "vh", children: "Thao tác" }) })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("tbody", { children: P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_react9.Fragment, { children: row(x) }, iK)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html10.Html, { h: P.html })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: Thi.X.q ? "Không tìm thấy ai. Bạn thử số điện thoại, hoặc bấm Tất cả." : need ? "Bạn nhập mật khẩu ở trên thì thấy đăng ký học viên gửi." : L.length ? "Không có đăng ký nào ở mục này." : "Chưa có đăng ký nào. Học viên gửi ở trang Đăng ký thi trong app thì hiện ở đây." }) })
      ] })
    ] });
  }
  function one(id) {
    if (Thi.X.id !== id) {
      Thi.X.id = id;
      Thi.X.no = "";
      Thi.X.ed = null;
    }
    const H = Thi.U().secHref, back = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: H("examregs"), children: "‹ Đăng ký thi" }) }), r = Thi.list().find((x) => x.id === id);
    if (!r) {
      const need = !Thi.key() || Thi.X.err === "key";
      if (!need && !Thi.X.list && !Thi.X.err) {
        Thi.load(true);
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
            back,
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { children: "Đăng ký thi" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải đăng ký thi…") })
        ] });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          back,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { children: need ? "Đăng ký thi" : "Không tìm thấy đăng ký này" }),
          need ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: Thi.X.err ? Thi.errText(Thi.X.err) : "Có thể học viên đã xóa." })
        ] }) }),
        need ? keyCard() : null
      ] });
    }
    const v = Thi.val(r), i = r.info || {}, inp = (k, t, ph, type) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "qtr-f", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { className: "qtr-in", "data-erf": k, type: type || "text", value: v[k] || "", placeholder: ph || "" })
    ] });
    const kv = (k, x) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: k }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: x })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          back,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h1", { children: [
            i.fullName || "",
            " ",
            tag2(r.status),
            okTag(r),
            A.regSoon(r) && Thi.WAIT.includes(r.status) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag er-t-red", children: "Gấp" })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: chuoi`${[r.exam, r.level, r.test].filter(Boolean).join(" · ")} · gửi lúc ${Thi.U().dtx(r.at)}${r.local ? " · chỉ nằm trên máy này" : r.demo ? " · tài khoản mẫu" : ""}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ra", children: [
          /^0\d{9}$/.test(i.phone || "") ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "qtr-btn ghost", href: chuoi`tel:${i.phone}`, children: chuoi`Gọi ${i.phone}` }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-era": "zalo", children: "Nhắn Zalo" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-ib danger", "data-era": "rm", "aria-label": "Xóa đăng ký", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html10.Html, { h: Thi.U().IC.trash }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "er-qtr-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "er-qtr-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Học viên muốn" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html10.Html, { h: A.regWantRows(r) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card", "data-tour-at": "er-update", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Cập nhật cho học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "Trạng thái" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Chon, { className: "qtr-in", "data-erf": "status", children: Thi.ST().map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Muc, { value: x.id, selected: !!(v.status === x.id), children: Thi.name(x) }, iK)) })
            ] }),
            inp("place", "Nơi thi", "Ví dụ: Trường ĐH Sư phạm TP.HCM, 280 An Dương Vương"),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "er-qtr-2", children: [
              inp("date", "Ngày thi", "", "date"),
              inp("time", "Giờ, phòng thi", "Ví dụ: 7:30, phòng 302")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "er-qtr-2", children: [
              inp("fee", "Lệ phí thi", "Ví dụ: 1.800.000đ"),
              inp("sbd", "Số báo danh")
            ] }),
            v.status === "scored" || v.score ? inp("score", "Điểm thi", r.exam === "APTIS" ? "Ví dụ: 152/200, B2" : "Ví dụ: 6.5, bậc 4 (B2)") : null,
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "Lời nhắn (học viên đọc được)" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "Tên bạn" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { className: "qtr-in", "data-erwho": "", maxLength: 60, autoComplete: "name", placeholder: "Ví dụ: Hoa", value: Thi.me() })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn pri", "data-era": "save", children: "Lưu cập nhật" }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Thông tin cá nhân" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-era": "copy", children: "Chép để điền đơn" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "er-kv", children: [
            kv(
              A.regLabel("idNo"),
              r.loiSo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: "Chưa đọc được số đã lưu. Bạn báo người phụ trách kỹ thuật." }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                Thi.X.no || A.regMask(i.idNo),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-era": "no", children: Thi.X.no ? "Ẩn" : "Hiện" })
              ] })
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html10.Html, { h: A.regInfoRows(Object.assign({}, i, { idNo: "" }), r.exam) })
          ] }),
          (r.xem || []).length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: chuoi`Đã xem số giấy tờ: ${r.xem.slice(-3).reverse().map((x) => (x.by || "?") + ", " + Thi.U().dtx(x.at)).join("; ")}` }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Thời gian" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Trạng thái" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Ghi chú" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("tbody", { children: (r.hist || []).slice().reverse().map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "qtr-nowrap", children: Thi.U().dtx(h.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: tag2(h.s) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: h.note || "" })
        ] }, iK)) })
      ] }) })
    ] });
  }

  // man/quan-tri/don-chuyen-khoan.tsx
  var import_react10 = __toESM(require_react());
  var import_html11 = __toESM(require_html());
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var Don = qua("donQt");
  function setup() {
    const P = Don.B(), miss = [
      !String(P.bankCode || "").trim() && "Mã ngân hàng cho QR",
      !String(P.accountNo || "").trim() && "Số tài khoản",
      !Don.api() && "địa chỉ máy chủ"
    ].filter(Boolean);
    return P.qrLive === false ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-help", children: 'Đang tắt "Nhận tiền thật" ở Bán hàng › Thanh toán: học viên đang thanh toán mô phỏng, chưa có đơn mới ở đây.' }) : miss.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-help", children: chuoi`Còn thiếu ${miss.join(", ")} (Bán hàng › Thanh toán) nên trang thanh toán của học viên vẫn là mô phỏng. Điền đủ thì QR quét được và đơn về đây.` }) : null;
  }
  function page3() {
    const head = /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h1", { children: "Đơn chuyển khoản" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: "Đơn hiện ở đây từ lúc khách đặt, chưa chắc khách đã chuyển. Bạn xem sao kê ngân hàng, đúng số tiền và nội dung thì bấm Xác nhận đã nhận tiền, khóa của học viên tự mở." })
        ] }),
        Don.key() ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-oda": "reload", children: "Tải lại" }) }) : null
      ] }),
      setup()
    ] });
    if (!Don.key() || Don.X.err === "key")
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        head,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", style: css("max-width:560px"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Nhập mật khẩu máy chủ để xem đơn" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: Don.U().keyHint }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("form", { "data-odaform": "key", className: "qtr-ra", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { className: "vh", htmlFor: "oda-key", children: "Mật khẩu máy chủ" }),
            pwBox(/* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { id: "oda-key", className: "qtr-in", type: "password", autoComplete: "off", placeholder: "Mật khẩu máy chủ" }), "max-width:280px"),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "qtr-btn pri", children: "Mở" })
          ] }),
          Don.X.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "mq-err", role: "alert", children: Don.errText("key") }) : null
        ] })
      ] });
    if (!Don.X.list) {
      if (!Don.X.err) Don.load(true);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        head,
        Don.X.err ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: Don.errText(Don.X.err) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-oda": "reload", children: "Thử lại" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải đơn…") })
      ] });
    }
    Don.load();
    const n = (f) => Don.X.list.filter((o) => Don.inF(o, f)).length, nq = Don.X.q.trim();
    const M = Don.X.list.filter((o) => Don.inF(o, Don.X.f) && Don.hit(o, nq));
    const row = (o) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Đơn", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { className: "mono", children: o.ref || o.id }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "qtr-mute", children: chuoi`Khách đặt đơn lúc ${Don.when(o.at)}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Người mua", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: o.name }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "qtr-mute", children: [
          o.phone,
          o.email ? chuoi` · ${o.email}` : ""
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { "data-l": "Nội dung", children: o.what }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Số tiền", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { className: "qtr-nowrap", children: A.money(o.total) }),
        Don.lack(o) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-red", children: chuoi`Thiếu ${A.money(Don.lack(o).less)}` })
        ] }) : Don.due(o) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-red", children: chuoi`Cần hoàn ${A.money(Don.gotOf(o))}` })
        ] }) : o.st === "wait" && Don.gotOf(o) >= o.total ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-amb", children: chuoi`Đã nhận ${A.money(Don.gotOf(o))}, chưa xác nhận` })
        ] }) : null,
        o.refunded ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-grn", children: chuoi`Đã hoàn ${A.money(o.refunded)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "qtr-mute", children: [
            Don.when(o.refundAt),
            o.refundBy ? chuoi` · ${o.refundBy}` : ""
          ] })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Trạng thái", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: chuoi`tag ${Don.ST[o.st][0]}`, children: Don.ST[o.st][1] }),
        o.st === "wait" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "qtr-mute", children: o.said ? "Học viên báo đã chuyển " + (o.more ? "nốt phần thiếu " : "") + Don.when(o.said) : "Mới mở mã QR, chưa báo đã chuyển" })
        ] }) : null,
        o.doneAt ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "qtr-mute", children: chuoi`${o.st === "off" ? "Hủy" : "Xác nhận"} lúc ${Don.when(o.doneAt)}${o.by ? chuoi` · ${o.by}` : ""}` })
        ] }) : null,
        o.st === "off" && o.why ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "qtr-mute", children: chuoi`Lý do: ${o.why}` })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "oda-acts", children: [
        o.st === "wait" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-oda": "paid", "data-id": o.id, children: "Xác nhận đã nhận tiền" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "lack", "data-id": o.id, children: "Chuyển thiếu" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "off", "data-id": o.id, children: "Hủy đơn" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          Don.due(o) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-oda": "refund", "data-id": o.id, children: "Đã hoàn tiền" }),
            " "
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "back", "data-id": o.id, children: o.st === "paid" ? "Bỏ xác nhận" : "Mở lại" })
        ] }),
        o.phone ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "zalo", "data-id": o.id, children: [
            A.icon && A.icon.zalo ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: A.icon.zalo(14) }),
              " "
            ] }) : null,
            "Nhắn Zalo"
          ] })
        ] }) : null
      ] }) })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      head,
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc đơn", children: [
        Don.FIL.filter(([f]) => f !== "due" || n("due") || Don.X.f === "due").map(([f, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "qtr-chip", "data-oda": "f", "data-v": f, "aria-pressed": Don.X.f === f, children: [
          t,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: n(f) })
        ] }, iK)),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { className: "vh", htmlFor: "oda-q", children: "Tìm đơn" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { id: "oda-q", className: "qtr-in", "data-odaq": "", placeholder: "Tìm mã đơn, tên, số điện thoại", value: Don.X.q, style: css("max-width:280px") })
      ] }),
      M.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("table", { className: "qtr-tbl xep", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Đơn" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Người mua" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Nội dung" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Số tiền" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Trạng thái" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tbody", { children: M.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_react10.Fragment, { children: row(x) }, iK)) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: nq ? "Không tìm thấy đơn nào. Bạn thử số điện thoại hoặc tên khách." : Don.X.f === "wait" ? "Không có đơn nào chưa xác nhận tiền." : Don.X.f === "due" ? "Không còn đơn nào cần hoàn tiền." : "Chưa có đơn nào ở mục này." }) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", style: css("max-width:560px"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Học viên quên mật khẩu" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: "Hỏi đúng tên và đơn đã mua trước khi đặt lại. App cấp mật khẩu tạm 6 số, dùng được 24 giờ. Chỉ gửi vào đúng số Zalo của tài khoản đó." }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("form", { "data-odaform": "reset", className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { className: "vh", htmlFor: "oda-ph", children: "Số điện thoại học viên" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { id: "oda-ph", className: "qtr-in", type: "tel", inputMode: "numeric", placeholder: "Số điện thoại học viên", style: css("max-width:240px") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "qtr-btn ghost", children: "Đặt lại mật khẩu" })
        ] })
      ] }),
      capCard()
    ] });
  }
  function capCard() {
    const K = Don.kyGoi(), T = A.TUTOR || {}, f = (k, t, a) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "qtr-f", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { className: "qtr-in", "data-odacap": k, value: Don.CAP[k], ...a })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", style: css("max-width:560px"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Cấp khóa, ngày Mentor cho học viên" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: "Dùng khi học viên đóng tiền ngoài app (học 1-1), được đền bù hoặc học bổng. App của học viên tự mở khi vào lại. Chưa có tài khoản thì cấp trước, học viên tạo tài khoản bằng đúng số này là nhận." }),
      T.on ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "button",
        {
          type: "button",
          className: "qtr-btn ghost sm",
          "data-oda": "cap11",
          style: css("white-space:normal;text-align:left"),
          children: chuoi`Điền theo học 1-1: ${+T.appMonths || 0} tháng app, ${+T.mentorDays || 0} ngày Mentor`
        }
      ) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("form", { "data-odaform": "cap", className: "oda-cap", children: [
        f("phone", "Số điện thoại tài khoản", { type: "tel", inputMode: "numeric", placeholder: "09..." }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "qtr-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Khóa học" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Chon, { className: "qtr-in", "data-odacap": "kt", children: K.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Muc, { value: x, selected: !!((Don.CAP.kt || K[0]) === x), children: A.packName(x) }, iK)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "oda-2", children: [
          f("thang", "Số tháng học (0 đến 36)", { type: "number", min: "0", max: "36", inputMode: "numeric", placeholder: "0" }),
          f("ngay", "Số ngày Mentor (0 đến 60)", { type: "number", min: "0", max: "60", inputMode: "numeric", placeholder: "0" })
        ] }),
        f("ly", "Lý do (học viên đọc được)", { maxLength: 80, placeholder: "Ví dụ: Học 1-1 VSTEP B1" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "qtr-btn pri", children: "Xem tài khoản rồi cấp" }) })
      ] })
    ] });
  }

  // man/quan-tri/mo-ban.tsx
  var import_react11 = __toESM(require_react());
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  var Mo = qua("moQt");
  function page4() {
    const on = Mo.sell(), L = Mo.checks(), pay = L.slice(0, 2).filter((x) => !x.ok), T1 = L.filter((x) => x.must), T2 = L.filter((x) => !x.must), done = (l) => `${l.filter((x) => x.ok).length}/${l.length} việc xong`;
    const live = !L.slice(0, 2).some((x) => !x.ok), pub = (A.CONTENT_PUBLISHED || {}).RULES || {};
    const now = on ? pub.selling === true ? "App đang bán thật." : "Bạn đã bật bán thật nhưng chưa xuất bản, học viên vẫn thấy bản cũ." : live ? "Chưa bật bán thật. Khách mua phải chuyển khoản và chờ duyệt đơn, nhưng tài khoản mẫu và mã giảm 100% vẫn dùng được." : "App đang ở chế độ dùng thử: khách bấm mua là khóa mở, không thu tiền.";
    const row = (x) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: x.t }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "qtr-mute", children: x.s })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: chuoi`tag ${x.ok ? "er-t-grn" : x.must ? "er-t-red" : "er-t-amb"}`, children: x.ok ? "Xong" : x.must ? "Còn thiếu" : "Nên xem" }),
      x.go ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "qtr-btn ghost sm", href: x.go, children: "Mở" }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h1", { children: "Sẵn sàng mở bán" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-mute", children: now })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Đang bán thật" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O, { type: "checkbox", "data-mb": "on", checked: !!on }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: on ? "Đang bật" : "Đang tắt" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Bật thì app bỏ thanh toán mô phỏng, nút điền thông tin mẫu, tài khoản mẫu và mã giảm 100%. Trang quản trị đăng nhập bằng mật khẩu máy chủ. Học viên thấy sau khi bạn xuất bản." }),
        on && pay.length ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "qtr-help", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Khách chưa tự trả tiền được:" }),
          chuoi` còn thiếu ${pay.map((x) => x.t.toLowerCase()).join(", ")}. Nút mua đang mời khách nhắn tư vấn viên.`
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Hiện trên Google" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O, { type: "checkbox", "data-mb": "gg", checked: !!Mo.gg() }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: Mo.gg() ? "Đang bật" : "Đang tắt" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Tắt thì Google gỡ dần app khỏi kết quả tìm kiếm, ai có link vẫn mở và học bình thường. Bật hay tắt đều mất vài ngày tới vài tuần mới thấy. Web giới thiệu có công tắc riêng ở Quản trị web." }),
        Mo.gg() !== (pub.googleOn === true) ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "qtr-help", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: chuoi`Bạn đã ${Mo.gg() ? "bật" : "tắt"} nhưng chưa xuất bản.` }),
          " Xuất bản xong, nhờ người phụ trách kỹ thuật đưa bản mới lên app thì Google mới thấy."
        ] }) : null,
        on && !Mo.gg() ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "qtr-help", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "App đang bán thật mà khách chưa tìm thấy trên Google." }),
          " Bạn bật công tắc này rồi xuất bản."
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Nhãn OLMS và Demo" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O, { type: "checkbox", "data-mb": "ng", checked: !!Mo.ng() }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: Mo.ng() ? "Đang bật" : "Đang tắt" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Để đội mình kiểm nội dung. Nhãn OLMS là bài app đã so và giống OLMS. Nhãn Demo là bài tự soạn, bài chưa giống OLMS, hoặc bài bạn đã sửa tay trong trang quản trị. App tự ẩn nhãn khi bạn bật Đang bán thật." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "qtr-ch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: "Phải xong trước khi bán" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "qtr-mute", children: done(T1) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "qtr-ul in mb-ul", children: T1.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_react11.Fragment, { children: row(x) }, iK)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "qtr-ch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: "Nên xem" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "qtr-mute", children: done(T2) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "qtr-ul in mb-ul", children: T2.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_react11.Fragment, { children: row(x) }, iK)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: "Cần người trả lời" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "qtr-ul in mb-ul", children: Mo.ASK.filter((x) => !x[3] || x[3]()).map(([q, why, k], iK) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: q }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "qtr-mute", children: why })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "qtr-btn ghost sm", href: Mo.U().secHref(k), children: "Mở" })
        ] }, iK)) })
      ] })
    ] });
  }

  // man/quan-tri/tro-ly.tsx
  var import_react12 = __toESM(require_react());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime());
  var Tro = qua("troQt");
  function tryOut() {
    if (!Tro.X.test.trim()) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: "Gõ như học viên hay gõ, không dấu, viết tắt cũng được. Kết quả tính theo bản bạn đang soạn." });
    return Tro.live(() => {
      const r = A.assistReply(Tro.X.test), k = r.id ? "tl" : r.pick ? "chon" : r.kind === "chao" ? "tl" : r.kind, T = {};
      A.assistKB().forEach((e) => {
        T[e.id] = e;
      });
      const [c, t] = Tro.KIND[k] || Tro.KIND.khong, F = r.id && Tro.W().faq.find((f) => f.id === r.id);
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "as-try", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: chuoi`tag ${c}`, children: t }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { children: r.id && T[r.id] && T[r.id].my ? "Bé tự lấy số của học viên đang hỏi (hạn gói, bài đang học, lượt Mentor)." : r.text || "" }),
        r.pick ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("ul", { children: r.pick.map((id, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("li", { children: (T[id] || {}).t || id }, iK)) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "qtr-ra", children: F ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "edit", "data-id": F.id, children: "Sửa câu này" }) : r.id ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "edit", "data-id": r.id, children: "Thêm cách hỏi cho câu này" }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "newq", children: "Thêm câu trả lời cho câu này" }) })
      ] });
    });
  }
  function list() {
    const V = Tro.vals(), fill = (s) => String(s || "").replace(/\{(\w+)\}/g, (m, k) => V[k] != null && V[k] !== "" ? V[k] : m), AU = Tro.live(() => A.assistKB().filter((e) => !e.faq)), n = Tro.C.norm(Tro.X.q), hit = (t, k) => !n || Tro.C.norm(t + " " + k).includes(n);
    const F = Tro.W().faq.filter((f) => (Tro.X.f === "all" || Tro.X.f === (f.g || "Khác")) && hit(f.q, f.k + " " + f.a)), R = Tro.X.f === "all" || Tro.X.f === Tro.AUTO ? AU.filter((e) => hit(e.t, e.k)) : [];
    const row = (id, t, a, k, onv, auto) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("td", { "data-l": "Câu hỏi", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: t }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: Tro.cut(a, 120) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { "data-l": "Cách hỏi", className: "qtr-nowrap", children: chuoi`${Tro.lines(k).length + 1} cách` }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { "data-l": "Đang dùng", children: auto ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag", children: "Tự động" }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "qtr-sw", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { type: "checkbox", "data-ason": id, checked: !!onv }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "vh", children: "Dùng câu này" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "edit", "data-id": id, children: auto ? "Thêm cách hỏi" : "Sửa" }) })
    ] });
    const chip = (v, t, c) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { type: "button", className: "qtr-chip", "data-asa": "f", "data-v": v, "aria-pressed": Tro.X.f === v, children: [
      t,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: c })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-ch as-lh", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc theo chủ đề", children: [
            chip("all", "Tất cả", Tro.W().faq.length + AU.length),
            Tro.groups().map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react12.Fragment, { children: chip(g, g, Tro.W().faq.filter((f) => (f.g || "Khác") === g).length) }, iK)),
            chip(Tro.AUTO, Tro.AUTO, AU.length)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { className: "vh", htmlFor: "asa-q", children: "Tìm câu" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { id: "asa-q", className: "qtr-in", "data-asq": "", placeholder: "Tìm câu hỏi, câu trả lời", value: Tro.X.q })
        ] }),
        F.length + R.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Câu hỏi và câu trả lời" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Cách hỏi" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Đang dùng" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tbody", { children: [
            F.map((f, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react12.Fragment, { children: row(f.id, fill(f.q), f.my ? "Bé tự lấy số của học viên đang hỏi." : fill(f.a), f.k, f.on !== false) }, iK)),
            R.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react12.Fragment, { children: row(e.id, e.t, e.x.replace(/\n/g, " "), e.k, true, 1) }, iK))
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", style: css("padding:18px 20px"), children: "Không có câu nào khớp. Đổi chủ đề hoặc xóa chữ đang tìm." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: "Câu “Tự động” lấy thẳng từ Bảng giá, Thông tin khóa, Thông tin kỳ thi, Sổ tay hướng dẫn. Sửa ở các mục đó là câu trả lời đổi theo; ở đây chỉ thêm cách hỏi." })
    ] });
  }
  function form2() {
    const E = Tro.X.edit, auto = E.auto, V = Tro.vals();
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("form", { className: "qtr-card as-form2", "data-asform": "1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { children: E.id && !E.isNew ? auto ? "Thêm cách hỏi" : "Sửa câu trả lời" : "Thêm câu trả lời" }),
      Tro.X.err ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "as-err", role: "alert", children: Tro.X.err }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { htmlFor: "as-q", children: "Câu hỏi" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { id: "as-q", className: "qtr-in", maxLength: 120, value: E.q, disabled: !!auto, placeholder: "Ví dụ: Có lớp học buổi tối không?" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { htmlFor: "as-k", children: [
          "Các cách hỏi khác ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: "· mỗi dòng một cách, càng nhiều cách bé càng hiểu đúng" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(OVan, { id: "as-k", className: "qtr-in", rows: 6, placeholder: "lớp tối\nhọc buổi tối được không\ncó ca tối không", value: Tro.lines(E.k).join("\n") })
      ] }),
      auto ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { children: [
          "Câu trả lời ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: "· tự động, sửa ở mục dữ liệu gốc" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "as-pre", children: E.a })
      ] }) : E.my ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: "Câu này bé tự lấy số của từng học viên (hạn gói, bài đang học, lượt Mentor), nên không có ô trả lời." }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { htmlFor: "as-a", children: [
            "Câu trả lời ",
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: "· 2 đến 3 câu ngắn. Giá, số điện thoại thì bấm chèn, đừng gõ tay" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(OVan, { id: "as-a", className: "qtr-in", rows: 4, maxLength: 600, value: E.a }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-chips qtr-vars", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: "Chèn số tự động:" }),
            Tro.VARS.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "as-pre", id: "as-pv", children: Tro.preview(E.a) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { htmlFor: "as-g", children: "Chủ đề" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chon, { id: "as-g", className: "qtr-in", children: [...new Set(Tro.groups().concat(E.g || []))].map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Muc, { selected: !!(g === E.g), children: g }, iK)) })
          ] }),
          [0, 1].map((i, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { htmlFor: chuoi`as-g${i}`, children: chuoi`Nút ${i + 1} dưới câu trả lời` }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Chon, { id: chuoi`as-g${i}`, className: "qtr-in", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Muc, { value: "", children: "Không có" }),
              Tro.GO().map(([k, t], iK2) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Muc, { value: k, selected: !!(Tro.lines(String(E.go || "").replace(/,/g, "|"))[i] === k), children: t }, iK2))
            ] })
          ] }, iK))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("fieldset", { className: "qtr-f wide as-chk", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("legend", { children: [
          "Hiện làm câu gợi ý khi mở khung chat ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: "· mỗi nhóm hiện tối đa 4 câu, câu mới chọn xếp đầu" })
        ] }),
        Tro.CHIPS.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { type: "checkbox", name: k, checked: !!Tro.chipOf(k).includes(E.id) }),
          " ",
          t
        ] }, iK))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-ra", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "submit", className: "qtr-btn pri", children: "Lưu câu này" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "cancel", children: "Thôi" }),
        E.own ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost danger", "data-asa": "del", children: "Xóa câu này" }) : null
      ] })
    ] });
  }
  function impBox() {
    const L = Tro.X.imp, ok = L.filter((x) => !x.bad);
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { children: "Xem trước khi nhập" }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", children: chuoi`${ok.filter((x) => !x.old).length} câu mới, ${ok.filter((x) => x.old).length} câu đã có sẽ được thay nội dung${L.length > ok.length ? chuoi`, ${L.length - ok.length} dòng bỏ qua (${L.filter((x) => x.bad).slice(0, 4).map((x) => "dòng " + x.row + " " + x.bad).join("; ")})` : ""}.` }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("ul", { className: "as-il", children: ok.slice(0, 8).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: x.q }),
        " ",
        x.old ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag", children: "Thay câu cũ" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: Tro.cut(x.a, 110) })
      ] }, iK)) }),
      ok.length > 8 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: chuoi`và ${ok.length - 8} câu nữa.` }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-ra", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn pri", "data-asa": "impok", disabled: !ok.length, children: chuoi`Nhập ${ok.length} câu` }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "impno", children: "Thôi" })
      ] })
    ] });
  }
  function pageQ() {
    Tro.load();
    const L = Tro.misses(), opt = rong(
      Tro.live(() => A.assistKB()).map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Muc, { value: e.id, children: Tro.cut(e.t, 70) }, iK))
    );
    const src = !/^http/.test(Tro.url()) || Tro.X.sErr === "action" || Tro.X.sErr === "old" ? "Đang chỉ thấy câu hỏi trên máy này. Câu của mọi học viên sẽ hiện khi máy chủ Hỏi Mentor được cập nhật bản mới (nhờ người phụ trách kỹ thuật, docs/08 mục cập nhật máy chủ)." : !Tro.key() || Tro.X.sErr === "key" ? "Đang chỉ thấy câu hỏi trên máy này. Nhập mật khẩu quản trị Mentor để xem câu của mọi học viên." : Tro.X.sErr ? "Chưa tải được danh sách từ máy chủ, đang hiện câu trên máy này." : "";
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h1", { children: "Câu trợ lý chưa trả lời được" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", children: "Câu hỏi nhiều xếp trước. Thêm câu trả lời, hoặc gắn vào câu đã có nếu cùng ý. Câu hỏi không kèm tên hay số điện thoại." })
      ] }) }),
      src ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", style: css("margin:0 0 12px"), children: src }) : null,
      /^http/.test(Tro.url()) && (!Tro.key() || Tro.X.sErr === "key") ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("form", { className: "qtr-card qtr-ra", "data-asform": "key", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { className: "vh", htmlFor: "as-pw", children: "Mật khẩu quản trị Mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { id: "as-pw", className: "qtr-in", type: "password", autoComplete: "off", placeholder: "Mật khẩu quản trị Mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "submit", className: "qtr-btn", children: "Xem câu của mọi học viên" })
      ] }) : null,
      Tro.X.edit ? form2() : L.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Câu hỏi" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Vì sao" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("tbody", { children: L.slice(0, 100).map((x, iK) => {
          const [c, t] = Tro.WHY[x.why] || Tro.WHY.khong;
          return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("td", { "data-l": "Câu hỏi", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: x.q }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: chuoi`${x.n > 1 ? chuoi`${x.n} lần · ` : ""}${x.who || ""}${x.page ? chuoi` · đang ở ${x.page}` : ""} · ${A.fmtDate(x.at)}` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { "data-l": "Vì sao", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: chuoi`tag ${c}`, children: t }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "act", children: Tro.X.pick === x.id ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { className: "vh", htmlFor: "as-link", children: "Câu có sẵn" }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Chon, { id: "as-link", className: "qtr-in", "data-aslink": x.id, children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Muc, { value: "", children: "Chọn câu cùng ý…" }),
                opt
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-asa": "miss", "data-id": x.id, children: "Thêm câu trả lời" }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "link", "data-id": x.id, children: "Gắn vào câu có sẵn" }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "skip", "data-id": x.id, children: "Bỏ qua" })
            ] }) })
          ] }, iK);
        }) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", children: "Chưa có câu nào. Khi học viên hỏi điều thư viện chưa có, câu hỏi sẽ nằm ở đây." }) })
    ] });
  }
  function page5() {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h1", { children: "Thư viện kiến thức trợ lý" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", children: "Những gì bé trả lời khi học viên bấm vào bé. Câu nào thư viện không có, bé chuyển tư vấn viên chứ không đoán." })
        ] }),
        Tro.X.edit || Tro.X.imp ? null : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn pri", "data-asa": "new", children: "Thêm câu trả lời" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "qtr-btn ghost as-file", children: [
            "Nhập từ Excel",
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { type: "file", accept: ".xlsx,.csv", "data-asfile": "" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "tpl", children: "Tải file mẫu" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "exp", children: "Tải danh sách" })
        ] })
      ] }),
      Tro.X.imp ? impBox() : Tro.X.edit ? form2() : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "qtr-card", "data-tour-at": "as-try", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { children: "Thử hỏi bé" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("form", { className: "qtr-ra", "data-asform": "try", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { className: "vh", htmlFor: "as-t", children: "Câu hỏi thử" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { id: "as-t", className: "qtr-in", maxLength: 300, placeholder: "Ví dụ: hp vstep 3 thang bn", value: Tro.X.test, style: css("max-width:460px") }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { className: "qtr-btn pri", children: "Hỏi" })
          ] }),
          tryOut()
        ] }),
        list()
      ] })
    ] });
  }

  // man/quan-tri/index.ts
  A.qtrMan = {
    ...trang_exports,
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
    don: page3,
    moBan: page4,
    troLy: page5,
    troLyHoi: pageQ
  };
  A.qtrVe = ve;
  A.qtrGo = goVe;
})();
