/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Các màn viết bằng React còn lại, mã nguồn: next/man/sau.ts · dấu 66f25630265cd88c */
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

  // chung:nen/html
  var require_html = __commonJS({
    "chung:nen/html"(exports, module) {
      module.exports = window.ITTS_MAN["nen/html"];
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

  // chung:nen/duong
  var require_duong = __commonJS({
    "chung:nen/duong"(exports, module) {
      module.exports = window.ITTS_MAN["nen/duong"];
    }
  });

  // chung:lo-trinh/manh
  var require_manh = __commonJS({
    "chung:lo-trinh/manh"(exports, module) {
      module.exports = window.ITTS_MAN["lo-trinh/manh"];
    }
  });

  // nen:react-dom
  var require_react_dom = __commonJS({
    "nen:react-dom"(exports, module) {
      module.exports = window.ITTS_REACT["react-dom"];
    }
  });

  // man/module/ModuleKhac.tsx
  var import_app = __toESM(require_app());
  var import_chung = __toESM(require_chung());
  var import_html = __toESM(require_html());
  var import_man = __toESM(require_man());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function The({ id, so: so2, hinh, nhan, thu }) {
    const M = import_app.A.MODULES[id], dv = M.unit || "bài", co = import_app.A.modOwned(id), con = import_app.A.appActive(), tung = import_app.A.account().items.length > 0;
    let dong;
    if (!co)
      dong = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        `${so2} ${dv} · ${thu} ${dv} miễn phí, ${so2 - thu} ${dv} đang khóa `,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chung.Icon, { ve: "lock", s: 13 })
      ] });
    else
      dong = `${so2} ${dv} · ` + (con ? "đã mở toàn bộ" : tung ? "các khóa đã hết hạn, gia hạn 1 khóa để mở lại" : import_app.A.uiTx("limModNo").replace(/^D/, "d"));
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "card mod-card", style: (0, import_chung.kieu)({ "--mc": M.color, "--mt": M.tint }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mod-art", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chung.Icon, { ve: hinh, s: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: nhan })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mod-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: M.name }),
          !co ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tag mod-try", children: `Dùng thử ${thu} ${dv}` }) : con ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tag t-grn", children: "Đã sở hữu" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "tag t-amb", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chung.Icon, { ve: "lock", s: 12 }),
            " Tạm khóa"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "muted", children: M.desc }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mod-n", children: dong }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mod-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mod-price", children: co ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: con ? (0, import_app.chu)("modOwned", "Đã mua") : (0, import_app.chu)("modPaused", "Tạm khóa: chưa có khóa học còn hạn") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: import_app.A.money(M.price) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: import_app.A.modCanBuy() ? "/ module" : (0, import_app.chu)("modPriceWith", "/ module, mua kèm khóa") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "btn b-r", href: M.href, children: co ? "Vào học" : "Dùng thử" }),
            !co ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "btn b-o", "data-buymod": id, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chung.Icon, { ve: "cart", s: 16 }),
              " Mua"
            ] }) : con ? null : tung ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "btn b-r", "data-renew": "", children: "Gia hạn khóa học" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "btn b-o", href: (0, import_chung.linkKhoa)(), children: import_app.A.uiTx("heroPickBtn") })
          ] })
        ] })
      ] })
    ] });
  }
  function ModuleKhac() {
    (0, import_man.useDuLieu)();
    const chep = import_app.A.copyTexts(), M = import_app.A.MODULES, ids = Object.keys(M), chepThu = ["short", "para", "essay"].reduce((n, l) => n + Math.min(M.type.trial, chep.filter((x) => x.lv === l).length), 0);
    const phu = import_app.A.modHetAll() ? import_app.A.uiTx("modAll", { n: ids.length }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      (0, import_app.chu)(
        "modPageSub",
        "Các module này giúp bạn luyện thêm ngoài khóa chính. Vài bài đầu dùng thử miễn phí. Mỗi module giá {gia}, học được toàn bộ bài khi bạn có khóa học còn hạn."
      ).replace("{gia}", import_app.A.money(import_app.A.MODULE_PRICE)),
      ids.filter((id) => !import_app.A.modOwned(id)).length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: `Từ 2 module giảm ${Math.round((import_app.A.MODULE_OFF || 0.1) * 100)}%.` })
      ] }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chung.MoDau, { mood: "hi", tren: "Module khác", ten: import_app.A.uiTx("modPageT"), phu }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_html.Html, { h: import_app.A.expiryNote() }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mod-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { id: "vocab", so: import_app.A.VTOPICS.length, hinh: "cards", nhan: `${import_app.A.VTOPICS.length} topic · sổ tay riêng`, thu: M.vocab.trial }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { id: "type", so: chep.length, hinh: "keyboard", nhan: "60 từ/phút", thu: chepThu }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { id: "dict", so: chep.length, hinh: "headphones", nhan: "Nghe · gõ · so đáp án", thu: chepThu }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { id: "pic", so: import_app.A.PIC_SETS.length, hinh: "image", nhan: "apple · dog · bicycle", thu: M.pic.trial }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { id: "shadow", so: import_app.A.SHADOW.length, hinh: "mic", nhan: "Nghe · nói theo · nghe lại", thu: M.shadow.trial }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { id: "phrase", so: import_app.A.PHRASES.length, hinh: "quote", nhan: "I look forward to…", thu: M.phrase.trial })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_html.Html, { h: import_app.A.modRuleBox() })
    ] });
  }
  (0, import_man.dangKy)("more", () => ({ title: "Module khác", edit: () => "#/module", than: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleKhac, {}) }));

  // man/module/TuVung.tsx
  var import_react = __toESM(require_react());
  var import_app2 = __toESM(require_app());
  var import_chung2 = __toESM(require_chung());
  var import_man2 = __toESM(require_man());
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var so = () => {
    const s = import_app2.A.store.get();
    return s.notebook = s.notebook || {};
  };
  var Cong = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 5v14M5 12h14" }) });
  var Loa = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M4 9h4l5-4v14l-5-4H4z" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" })
  ] });
  function AnhBia({ t: t4 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { className: "vt-cover", viewBox: "0 0 400 190", preserveAspectRatio: "xMidYMid slice", role: "img", "aria-label": "Ảnh bìa topic " + t4.name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("linearGradient", { id: "g-" + t4.id, x1: "0", y1: "0", x2: "1", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "0", stopColor: t4.c1 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "1", stopColor: t4.c2 })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { width: "400", height: "190", fill: `url(#g-${t4.id})` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "340", cy: "30", r: "70", fill: "#fff", opacity: ".45" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "40", cy: "180", r: "60", fill: "#fff", opacity: ".4" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "150", y: "120", width: "120", height: "120", rx: "30", fill: "#fff", opacity: ".35", transform: "rotate(18 210 180)" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: "95", y: "128", fontSize: "74", textAnchor: "middle", children: t4.art[0] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: "210", y: "112", fontSize: "88", textAnchor: "middle", children: t4.art[1] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: "315", y: "138", fontSize: "62", textAnchor: "middle", children: t4.art[2] })
    ] });
  }
  var locNho = "all";
  function DanhSach() {
    (0, import_man2.useDuLieu)();
    const [loc, setLoc] = (0, import_react.useState)(locNho), giu = (0, import_man2.useGiuCho)(), luu = Object.keys(so()).length;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_chung2.DauTrang,
        {
          ten: `${import_app2.A.VTOPICS.length} chủ đề từ vựng`,
          phu: "Mỗi chủ đề 8 đến 10 từ, có hình, phiên âm và câu ví dụ.",
          ben: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "btn b-o", href: "#/module/tu-vung/so-tay", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "cards", s: 16 }),
            " Sổ tay của tôi" + (luu ? ` (${luu})` : "")
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_chung2.KhungModule,
        {
          id: "vocab",
          thu: `${import_app2.A.MODULES.vocab.trial} topic đầu`,
          moi: `miễn phí. Mở khóa cả ${import_app2.A.VTOPICS.length} topic với giá ${import_app2.A.money(import_app2.A.MODULES.vocab.price)}. Sổ tay của tôi luôn dùng miễn phí.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.LocDoKho, { ds: import_app2.A.VTOPICS, muc: (t4) => t4.level, dang: loc, doi: (k, nut) => giu(nut, () => setLoc(locNho = k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "vt-grid", children: import_app2.A.VTOPICS.map((t4, i) => {
        if (!import_app2.A.diffOk(loc, t4.level)) return null;
        const n = t4.words.filter((w) => so()[w[0]]).length, N = t4.words.length, khoa = import_app2.A.modLocked("vocab", i);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "vt-card" + (khoa ? " locked" : ""), href: "#/module/tu-vung/" + t4.id, "data-buymod": khoa ? "vocab" : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-img", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AnhBia, { t: t4 }),
            khoa ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "vt-lock", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "lock", s: 14 }),
              " Mua để mở"
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: t4.name }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: t4.vi }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-prog", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "vt-bar", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { style: { width: Math.round(n / N * 100) + "%" } }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: `${n}/${N}` })
            ] })
          ] })
        ] }, t4.id);
      }) })
    ] });
  }
  function MotTopic({ t: t4 }) {
    const ve3 = (0, import_man2.useDuLieu)(), giu = (0, import_man2.useGiuCho)(), S = so(), n = t4.words.filter((w) => S[w[0]]).length, du = n === t4.words.length, nhanDu = du ? "Bỏ tất cả khỏi sổ tay" : "Thêm tất cả vào sổ tay";
    const doi = (w, nut) => {
      const K = so();
      if (K[w]) delete K[w];
      else {
        K[w] = t4.id;
        import_app2.A.toast(`Đã thêm "${w}" vào sổ tay`);
      }
      import_app2.A.store.save();
      giu(nut, ve3);
    };
    const doiHet = (nut) => {
      const K = so();
      t4.words.forEach((w) => {
        if (du) delete K[w[0]];
        else K[w[0]] = t4.id;
      });
      import_app2.A.store.save();
      import_app2.A.toast(du ? "Đã bỏ cả topic khỏi sổ tay" : `Đã thêm ${t4.words.length} từ vào sổ tay`);
      giu(nut, ve3);
    };
    const trong = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "muted", children: "–" });
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_chung2.DauTrang,
        {
          dau: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "vt-hd", children: t4.words[0][3] }),
          ten: t4.name,
          phu: `${t4.vi} · ${t4.words.length} từ · Đã lưu ${n}/${t4.words.length} vào sổ tay`,
          ben: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.TocDoDoc, {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "btn b-o", href: "#/module/tu-vung/so-tay", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "cards", s: 16 }),
              " Sổ tay của tôi"
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "vt-table-wrap", tabIndex: 0, "aria-label": "Bảng từ vựng", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "vt-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "c-add", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              className: "vt-plus head" + (du ? " on" : ""),
              "data-nball": "",
              "aria-label": nhanDu,
              title: nhanDu,
              onClick: (e) => doiHet(e.currentTarget),
              children: du ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "check", s: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Cong, {})
            }
          ) }),
          ["Từ", "Hình", "Nghĩa tiếng Anh", "Nghĩa tiếng Việt", "Cấp độ", "Trái nghĩa", "Đồng nghĩa", "Ví dụ"].map((x) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: x }, x))
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: t4.words.map(([w, loai, ipa, hinh, en, vi, muc, trai, dong, vd]) => {
          const co = !!S[w];
          return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { className: co ? "on" : "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "c-add", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                className: "vt-plus" + (co ? " on" : ""),
                "data-nb": w,
                "aria-pressed": co,
                "aria-label": `${co ? "Bỏ khỏi" : "Thêm vào"} sổ tay: ${w}`,
                onClick: (e) => doi(w, e.currentTarget),
                children: co ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "check", s: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Cong, {})
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "c-word", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-w", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("b", { children: [
                  w + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: `(${loai})` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ipa", children: ipa })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "vt-say", "data-say": w, "aria-label": "Nghe " + w, onClick: () => import_app2.A.tts.play(w), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Loa, {}) })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "c-img", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "vt-pic", role: "img", "aria-label": "Hình minh họa " + w, children: hinh }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "data-h": "Nghĩa (Anh)", className: "c-en", children: en }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "data-h": "Nghĩa (Việt)", className: "c-vi", children: vi }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "data-h": "Cấp độ", className: "c-lvl", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: muc }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "data-h": "Trái nghĩa", children: trai || trong }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "data-h": "Đồng nghĩa", children: dong ? dong.split(", ").map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react.Fragment, { children: [
              i ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}) : null,
              x
            ] }, i)) : trong }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { "data-h": "Ví dụ", className: "c-ex", children: vd })
          ] }, w);
        }) })
      ] }) })
    ] });
  }
  (0, import_man2.dangKy)("vocab", (id) => {
    let t4 = id ? import_app2.A.vtopic(id) : void 0;
    if (id && !t4) return null;
    if (t4 && import_app2.A.modLocked("vocab", import_app2.A.VTOPICS.indexOf(t4))) {
      import_app2.A.lockedLink("vocab");
      t4 = void 0;
    }
    return t4 ? { title: "Topic " + t4.name, crumb: ["#/module/tu-vung", "Bộ sưu tập từ vựng"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MotTopic, { t: t4 }) } : { title: "Bộ sưu tập từ vựng", crumb: ["#/module", "Module khác"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DanhSach, {}) };
  });

  // man/module/SoTayTu.tsx
  var import_react2 = __toESM(require_react());
  var import_app3 = __toESM(require_app());
  var import_chung3 = __toESM(require_chung());
  var import_html2 = __toESM(require_html());
  var import_man3 = __toESM(require_man());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var KHOA = "itts-vocab";
  var nguon = (v) => v.topic ? "Chủ đề " + v.topic : "Bài " + v.sno;
  var thuoc = () => {
    const s = import_app3.A.store.get();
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
    const [loc, setLoc] = (0, import_react2.useState)(N.filter || "all"), [tu, setTu] = (0, import_react2.useState)(N.src || "all"), [xem, setXem] = (0, import_react2.useState)(N.mode || "list"), [so2, setSo] = (0, import_react2.useState)(N.idx || 0), [tim, setTim] = (0, import_react2.useState)(""), [lat, setLat] = (0, import_react2.useState)(false);
    (0, import_react2.useEffect)(() => {
      sessionStorage.setItem(KHOA, JSON.stringify({ filter: loc, src: tu, mode: xem, idx: so2 }));
    }, [loc, tu, xem, so2]);
    const T2 = thuoc(), het = import_app3.A.vocabList(), k = het.filter((v) => T2[v.w]).length, pct = het.length ? Math.round(k / het.length * 100) : 0, q = tim.toLowerCase();
    const L = het.filter(
      (v) => (tu === "all" || nguon(v) === tu) && (loc === "all" || loc === "known" === !!T2[v.w]) && (!q || (v.w + " " + v.m).toLowerCase().includes(q))
    );
    const veDau = () => {
      setSo(0);
      setLat(false);
    };
    const danhDau = (w, nut) => {
      const K = thuoc();
      if (K[w]) delete K[w];
      else K[w] = 1;
      import_app3.A.store.save();
      giu(nut, () => {
        if (xem === "cards" && K[w] && loc === "learning") setLat(false);
        ve3();
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        import_chung3.DauTrang,
        {
          dau: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "ring", style: (0, import_chung3.kieu)({ "--p": pct }), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: pct + "%" }) }),
          tren: "Từ vựng của bạn",
          ten: `${k}/${het.length} từ đã thuộc`,
          phu: "Đây là từ trong các bài học và các chủ đề hay gặp trong đề. Bạn bấm loa để nghe và đánh dấu từ đã thuộc để ôn phần còn lại."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "v-mode", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sh-seg v-seg", role: "tablist", "aria-label": "Cách xem", children: [
        ["list", "Danh sách"],
        ["cards", "Flashcard"]
      ].map(([m, t4]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          role: "tab",
          "data-mode": m,
          "aria-selected": xem === m,
          onClick: (e) => giu(e.currentTarget, () => {
            setXem(m);
            veDau();
          }),
          children: t4
        },
        m
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row v-tools", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "filters", role: "group", "aria-label": "Lọc", children: [
          ["all", "Tất cả", het.length],
          ["learning", "Đang học", het.length - k],
          ["known", "Đã thuộc", k]
        ].map(([f, t4, n]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            "data-filter": f,
            "aria-pressed": loc === f,
            onClick: (e) => giu(e.currentTarget, () => {
              setLoc(f);
              veDau();
            }),
            children: [
              t4 + " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: n })
            ]
          },
          f
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row", style: { gap: 10 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
              children: ["all", ...new Set(het.map(nguon))].map((x) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: x, children: x === "all" ? "Tất cả nguồn" : x }, x))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.TocDoDoc, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { id: "v-body", children: !L.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "card pad empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: "Không có từ nào khớp. Bạn thử bỏ bớt bộ lọc nhé." })
      ] }) : xem === "cards" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DanhSach2, { L, khoa: [loc, tu, tim].join("|"), danhDau }) })
    ] });
  }
  function DanhSach2({ L, khoa, danhDau }) {
    (0, import_man3.useDuLieu)();
    const P = import_app3.A.pager("vocab", L, { per: import_app3.A.pagerPer() * 2, key: khoa }), T2 = thuoc();
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "card v-list", "data-pgl": "vocab", children: P.rows.map((v) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "v-row" + (T2[v.w] ? " known" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "v-say", "data-say": v.w, "aria-label": "Nghe " + v.w, onClick: () => import_app3.A.tts.play(v.w), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "ear", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "v-tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: v.w }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: v.m }),
          v.ex ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: v.ex }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "v-src", children: nguon(v) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "v-k", "data-known": v.w, "aria-pressed": !!T2[v.w], onClick: (e) => danhDau(v.w, e.currentTarget), children: T2[v.w] ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "check", s: 15 }),
          " Đã thuộc"
        ] }) : "Đánh dấu thuộc" })
      ] }, v.w)) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_html2.Html, { h: P.html })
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
    const v = L[so2], hinh = import_app3.A.wordArt(v.w, v.topic || "Bài " + v.sno), da = !!thuoc()[v.w];
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "vflash-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          className: "vflash" + (lat ? " on" : "") + (hinh.own ? "" : " fc-topic"),
          style: (0, import_chung3.kieu)({ "--fc1": hinh.c1, "--fc2": hinh.c2 }),
          "data-pic": hinh.pic,
          "data-flip": "",
          "aria-label": "Lật thẻ",
          onClick: () => setLat(!lat),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "f-front", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "vf-wm", "aria-hidden": "true", children: hinh.pic }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "vf-pic", "aria-hidden": "true", children: hinh.pic }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: v.topic ? nguon(v) : `${nguon(v)} · ${v.stitle}` }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: v.w }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("em", { children: "Bấm để xem nghĩa" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "f-back", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: v.m }),
              v.ex ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: v.ex }) : null
            ] })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "vflash-ctl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "btn b-o", "data-nav": "-1", disabled: !so2, onClick: (e) => sang(so2 - 1, e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "back" }),
          " Trước"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "muted", children: `${so2 + 1}/${L.length}` }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "btn b-o", "data-say": v.w, onClick: () => import_app3.A.tts.play(v.w), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "ear", s: 16 }),
          " Nghe"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "btn " + (da ? "b-g" : "b-o"), "data-known": v.w, onClick: (e) => danhDau(v.w, e.currentTarget), children: da ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "check", s: 15 }),
          " Đã thuộc"
        ] }) : "Đã thuộc" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "btn b-r", "data-nav": "1", disabled: so2 >= L.length - 1, onClick: (e) => sang(so2 + 1, e.currentTarget), children: [
          "Tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "next", s: 16 })
        ] })
      ] })
    ] });
  }
  (0, import_man3.dangKy)("vocabMine", () => ({
    title: "Sổ tay từ vựng",
    crumb: ["#/module/tu-vung", "Bộ sưu tập từ vựng"],
    edit: () => "#/tu-theo-chu-de",
    than: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SoTayTu, {})
  }));

  // man/module/LuyenGo.tsx
  var import_react3 = __toESM(require_react());
  var import_app4 = __toESM(require_app());
  var import_chung4 = __toESM(require_chung());
  var import_html3 = __toESM(require_html());
  var import_man4 = __toESM(require_man());
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var MUC = [
    ["short", "Câu ngắn"],
    ["para", "Đoạn văn"],
    ["essay", "Bài viết"]
  ];
  var NHO_MUC = "itts-write-lv";
  var maMod = (c) => c === "dict" ? "dict" : "type";
  var chuan = (c) => c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/\r/g, "");
  var tot = () => {
    const s = import_app4.A.store.get();
    return s.copyBest = s.copyBest || {};
  };
  var lichSu = () => {
    const s = import_app4.A.store.get();
    return s.copyHist = s.copyHist || {};
  };
  var tocDo = (text, giay) => Math.round(import_app4.A.words(text) / Math.max(giay, 1) * 60);
  var cungMuc = (lv) => import_app4.A.copyTexts().filter((x) => x.lv === lv);
  var biKhoa = (c, x) => import_app4.A.modLocked(
    maMod(c),
    cungMuc(x.lv).findIndex((y) => y.id === x.id)
  );
  var demDung = (T2, U) => {
    let n = 0;
    for (let i = 0; i < T2.length && i < U.length; i++) if (U[i] === T2[i]) n++;
    return n;
  };
  function DanhSach3({ cach }) {
    (0, import_man4.useDuLieu)();
    const [muc, setMuc] = (0, import_react3.useState)(() => sessionStorage.getItem(NHO_MUC) || "short"), giu = (0, import_man4.useGiuCho)(), id = maMod(cach), nghe2 = cach === "dict", bai = import_app4.A.copyTexts();
    const L = bai.filter((x) => x.lv === muc), khoa = L.filter((_, i) => import_app4.A.modLocked(id, i)), mo2 = L.filter((_, i) => !import_app4.A.modLocked(id, i));
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        import_chung4.DauTrang,
        {
          tren: "Module · " + (nghe2 ? "Nghe chép chính tả" : "Luyện gõ nhanh"),
          ten: nghe2 ? "Nghe và gõ lại thật chuẩn" : "Chép lại câu mẫu thật nhanh, thật chuẩn",
          phu: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            (nghe2 ? "Bấm loa, nghe rồi gõ lại. " : "") + "Chữ bạn gõ đúng có màu ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { style: { color: "var(--grnI)" }, children: "xanh" }),
            ", chữ sai có màu ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { className: "tx-amb", children: "vàng" }),
            ". Đồng hồ chạy khi bạn bắt đầu gõ."
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TongKet, { cach, bai }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "filters", children: MUC.map(([m, t4]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          "data-lv": m,
          "aria-pressed": muc === m,
          onClick: (e) => giu(e.currentTarget, () => {
            sessionStorage.setItem(NHO_MUC, m);
            setMuc(m);
          }),
          children: [
            t4 + " ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: bai.filter((x) => x.lv === m).length })
          ]
        },
        m
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        import_chung4.KhungModule,
        {
          id,
          thu: `${import_app4.A.MODULES[id].trial} bài đầu`,
          moi: `mỗi mức miễn phí. Mở khóa toàn bộ với giá ${import_app4.A.money(import_app4.A.MODULES[id].price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid g-other", children: mo2.map((x) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TheBai, { x, cach }, x.id)) }),
      khoa.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "card pad cp-lock", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: import_app4.A.uiTx("cpLocked", { n: khoa.length }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid g-other", children: khoa.slice(0, 30).map((x) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "card cp-item locked", "data-buymod": id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: x.title }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.NhanKhoa, {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "muted", children: x.sub }),
          nghe2 ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: x.text.slice(0, 60) + "…" })
        ] }, x.id)) })
      ] }) : null
    ] });
  }
  function TheBai({ x, cach }) {
    const k = cach + ":" + x.id, b = tot()[k], n = (lichSu()[k] || []).length;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "card cp-item", "data-pick": x.id, onClick: () => (0, import_man4.di)(import_app4.A.url.write(cach, x.id)), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: x.title }),
        b ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "check", s: 12 }),
          ` ${b.acc}% · ${(0, import_app4.mmss)(b.secs)}` + (n > 1 ? ` · ${n} lần` : "")
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tag t-gray", children: `${import_app4.A.words(x.text)} từ` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "muted", children: x.sub }),
      cach === "dict" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "cp-ear", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "volume", s: 18 }),
        " " + import_app4.A.uiTx("cpEar")
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: x.text.slice(0, 110) + (x.text.length > 110 ? "…" : "") })
    ] });
  }
  var O = ({ ten, so: so2, duoi }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: so2 }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: duoi })
  ] });
  function TongKet({ cach, bai }) {
    const L = Object.entries(lichSu()).filter(([k]) => k.startsWith(cach + ":"));
    if (!L.length) return null;
    let cao = 0, ten = "", luot2 = 0, tong = 0;
    L.forEach(([k, H2]) => {
      const x = bai.find((y) => cach + ":" + y.id === k);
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
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "cp-stats", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Tốc độ cao nhất", so: `${cao} từ/phút`, duoi: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Bài đã chép", so: L.length, duoi: `${luot2} lượt` }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Chính xác trung bình", so: `${Math.round(tong / Math.max(luot2, 1))}%`, duoi: cach === "dict" ? "Nghe chép" : "Chép theo mẫu" })
    ] });
  }
  var DoanMau = (0, import_react3.memo)(function DoanMau2({ T: T2, U, nghe: nghe2, mo: mo2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "cp-model", id: "cp-model", "aria-label": "Đoạn mẫu", children: T2.split("").map((c, i) => {
      const ch = c === "\n" ? "↵\n" : c;
      if (i < U.length)
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: U[i] === c ? "c-ok" : "c-no", children: ch }, i);
      const an = nghe2 && i >= mo2 && /[A-Za-z0-9]/.test(c);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: (i === U.length ? "c-cur" : "") + (an ? " c-hid" : i < mo2 && nghe2 ? " c-hint" : ""), children: an ? "•" : ch }, i);
    }) });
  });
  function ChepBai({ x, cach }) {
    const nghe2 = cach === "dict", T2 = chuan(x.text), [go, setGo] = (0, import_react3.useState)(""), [giay, setGiay] = (0, import_react3.useState)(0), [mo2, setMo] = (0, import_react3.useState)(0), [soGoiY, setSoGoiY] = (0, import_react3.useState)(0), [goiY, setGoiY] = (0, import_react3.useState)(null), [xong, setXong] = (0, import_react3.useState)(null), [chay, setChay] = (0, import_react3.useState)(false);
    const t0 = (0, import_react3.useRef)(0), dem = (0, import_react3.useRef)(0), o = (0, import_react3.useRef)(null), U = chuan(go), dung = demDung(T2, U), n = Math.min(U.length, T2.length);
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
        import_app4.A.tts.stop();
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
      const s = Math.max(1, Math.round((Date.now() - t0.current) / 1e3)), acc = Math.round(demDung(T2, V) / T2.length * 100), k = cach + ":" + x.id, B = tot(), cu = B[k], H2 = lichSu();
      import_app4.A.tieng(acc >= 80 ? "ok" : "some");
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
      setMo(Math.max(mo2, e));
      setGoiY({ lech: lech ? k + 1 : 0, chu: tu || (lech ? T2.slice(k, k + 12) : "") });
      (_a = o.current) == null ? void 0 : _a.focus();
    };
    const dapAn = () => {
      if (goiY === "dapan") {
        setGoiY(null);
        return;
      }
      setSoGoiY(soGoiY + 1);
      setMo(T2.length);
      setGoiY("dapan");
    };
    const lamLai = () => {
      import_app4.A.tts.stop();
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
    const ve3 = () => {
      sessionStorage.setItem(NHO_MUC, x.lv);
      (0, import_man4.di)(import_app4.A.url.write(cach));
    };
    const baiSau = () => {
      const L = cungMuc(x.lv), y = L[(L.findIndex((z) => z.id === x.id) + 1) % L.length];
      if (biKhoa(cach, y)) import_app4.A.showModule(maMod(cach));
      else (0, import_man4.di)(import_app4.A.url.write(cach, y.id));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card pad cp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn btn-sm b-o", "data-backlist": "", onClick: ve3, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "back" }),
          " Danh sách"
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-time", "aria-live": "off", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "clock", s: 18 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { id: "cp-time", children: (0, import_app4.mmss)(giay) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: import_app4.A.buddyChips() }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", style: { alignItems: "flex-end" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "eyebrow", children: `${x.sub} · ${nghe2 ? "Nghe chép chính tả" : "Chép theo mẫu"}` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { style: { fontSize: 20 }, children: x.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
          nghe2 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                className: "btn b-o btn-sm",
                "data-listen": "",
                onClick: () => {
                  batGio();
                  import_app4.A.tts.play(T2.replace(/\n+/g, " "), null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "ear", s: 16 }),
                  " Nghe" + (import_app4.A.tts.ok ? "" : " (trình duyệt chưa hỗ trợ)")
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.TocDoDoc, { cls: "sm" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-o btn-sm", "data-hint": "", onClick: moGoiY, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "bulb", s: 16 }),
            " Gợi ý"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-o btn-sm", "data-showans": "", onClick: dapAn, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "check", s: 16 }),
            " Xem đáp án"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { id: "cp-hint", className: "cp-hint", hidden: !goiY, children: goiY === "dapan" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: "Đáp án:" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "cp-ans", children: x.text })
      ] }) : goiY ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "bulb", s: 16 }),
        goiY.lech ? ` Bạn gõ lệch từ ký tự thứ ${goiY.lech}. Chữ đúng tiếp theo là: ` : " Từ tiếp theo: ",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: goiY.chu })
      ] }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DoanMau, { T: T2, U, nghe: nghe2, mo: mo2 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { id: "cp-prog", style: { width: Math.round(n / T2.length * 100) + "%" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { id: "cp-stat", className: "muted", children: `${n}/${T2.length} ký tự` + (U || chay ? ` · ${n - dung} chỗ sai` : "") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { id: "cp-out", children: xong ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(KetQua, { x, cach, acc: xong.acc, giay: xong.giay, goiY: soGoiY, lamLai, baiSau }) : null })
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
    const dinh = acc >= 95 && goiY === 0, kha = acc >= 80, loi2 = dinh ? giay < import_app4.A.words(x.text) * 2 ? "Vừa nhanh vừa chuẩn, quá đỉnh luôn!" : "Chép chuẩn từng chữ, giỏi lắm!" : acc >= 95 ? "Chuẩn rồi! Lần sau thử không dùng gợi ý nhé." : kha ? "Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn." : "Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!";
    const L = lichSu()[cach + ":" + x.id] || [], g = L.map((h) => h.secs), nhanh = Math.min(...g), cham = Math.max(...g);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-res " + (dinh ? "ok" : kha ? "mid" : "no"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Be, { mood: dinh ? "win" : kha ? "ok" : "sad", s: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: loi2 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "bd-tease", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.LoiBe, { kieu: dinh ? "write" : kha ? "ok" : "tease", hat: giay }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "chips", style: { justifyContent: "flex-start", marginTop: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: `Độ chính xác ${acc}%` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: `Thời gian ${(0, import_app4.mmss)(giay)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: `${tocDo(x.text, giay)} từ/phút` }),
          goiY ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: `Dùng ${goiY} gợi ý` }) : null
        ] })
      ] }),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-cheer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SoVoiTruoc, { L }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-recs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Nhanh nhất", so: (0, import_app4.mmss)(nhanh), duoi: `${tocDo(x.text, nhanh)} từ/phút` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Chậm nhất", so: (0, import_app4.mmss)(cham), duoi: `${tocDo(x.text, cham)} từ/phút` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Chính xác nhất", so: Math.max(...L.map((h) => h.acc)) + "%", duoi: " " }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Số lần chép", so: L.length, duoi: "lần" })
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "btn b-o", "data-again": "", onClick: lamLai, children: "Làm lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-r", "data-nextt": "", onClick: baiSau, children: [
          "Bài tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "next", s: 16 })
        ] })
      ] })
    ] });
  }
  function SoVoiTruoc({ L }) {
    const nay = L[L.length - 1], cu = L.slice(0, -1);
    if (!cu.length)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "flame", s: 16 }),
        ` Đây là lần đầu bạn chép bài này. Bạn thử làm lại để phá kỷ lục ${(0, import_app4.mmss)(nay.secs)} của chính mình nhé!`
      ] });
    const truoc = cu[cu.length - 1], hon = truoc.secs - nay.secs, kyLuc = Math.min(...cu.map((h) => h.secs)), them = nay.acc > Math.max(...cu.map((h) => h.acc)) ? ` Độ chính xác cao nhất từ trước đến giờ (${nay.acc}%)!` : "";
    if (nay.secs < kyLuc)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "flame", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: "Kỷ lục mới!" }),
        ` Nhanh hơn kỷ lục cũ ${kyLuc - nay.secs} giây.${them}`
      ] });
    if (hon > 0)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "bolt", s: 16 }),
        " Nhanh hơn lần trước ",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: `${hon} giây` }),
        `. Bạn tiến bộ rõ rồi!${them}`
      ] });
    if (hon === 0)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "bolt", s: 16 }),
        ` Bằng đúng lần trước. Giữ phong độ tốt lắm!${them}`
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "bulb", s: 16 }),
      ` Chậm hơn lần trước ${-hon} giây, nhưng ${nay.acc >= truoc.acc ? "chính xác không kém" : "không sao"}. Chậm mà chắc vẫn hơn!${them}`
    ] });
  }
  (0, import_man4.dangKy)("write", (c, id) => {
    const cach = c === "dict" ? "dict" : "copy";
    let x = id ? import_app4.A.copyTexts().find((y) => y.id === id) : void 0;
    if (x && biKhoa(cach, x)) {
      import_app4.A.lockedLink(maMod(cach));
      x = void 0;
    }
    return {
      title: cach === "dict" ? "Nghe chép chính tả" : "Luyện gõ nhanh",
      crumb: ["#/module", "Module khác"],
      edit: () => "#/bai-chep",
      than: x ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ChepBai, { x, cach }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DanhSach3, { cach })
    };
  });

  // man/module/NhinTranh.tsx
  var import_react4 = __toESM(require_react());
  var import_app5 = __toESM(require_app());
  var import_chung5 = __toESM(require_chung());
  var import_man5 = __toESM(require_man());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var GOC = "#/module/nhin-tranh";
  var chuan2 = (x) => x.trim().toLowerCase().replace(/\s+/g, " ");
  var diem = () => {
    const s = import_app5.A.store.get();
    return s.picBest = s.picBest || {};
  };
  function DanhSach4() {
    (0, import_man5.useDuLieu)();
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_chung5.DauTrang,
        {
          tren: "Module · Nhìn tranh gõ từ vựng",
          ten: "Nhìn hình, gõ đúng từ tiếng Anh",
          phu: "Mỗi bài có 8 từ cùng chủ đề, bạn gõ xong thì bấm Enter. Nếu chưa nhớ ra, bạn bấm Gợi ý để mở từng chữ cái."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_chung5.KhungModule,
        {
          id: "pic",
          thu: `${import_app5.A.MODULES.pic.trial} bài đầu`,
          moi: `miễn phí. Mở khóa cả ${import_app5.A.PIC_SETS.length} bài với giá ${import_app5.A.money(import_app5.A.MODULES.pic.price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "grid g-other", children: import_app5.A.PIC_SETS.map((s, i) => {
        const khoa = import_app5.A.modLocked("pic", i), b = diem()[s.id];
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            className: "card pic-set" + (khoa ? " locked" : ""),
            ...khoa ? { "data-buymod": "pic" } : { "data-set": s.id, onClick: () => (0, import_man5.di)(`${GOC}/${s.id}`) },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "pic-row", children: s.words.slice(0, 4).map((w) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: w[0] }, w[1])) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: `Bài ${i + 1} · ${s.name}` }),
                khoa ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.NhanKhoa, {}) : b != null ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "check", s: 12 }),
                  ` ${b}/8`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tag t-gray", children: "8 từ" })
              ] })
            ]
          },
          s.id
        );
      }) })
    ] });
  }
  function LamBai({ so: so2 }) {
    const bai = import_app5.A.PIC_SETS[so2], [cau, setCau] = (0, import_react4.useState)(0), [go, setGo] = (0, import_react4.useState)(""), [mo2, setMo] = (0, import_react4.useState)(0), [kq, setKq] = (0, import_react4.useState)([]), [ra, setRa] = (0, import_react4.useState)(null);
    const o = (0, import_react4.useRef)(null), tiep = (0, import_react4.useRef)(null), het = cau >= bai.words.length, dap = het ? "" : bai.words[cau][1];
    (0, import_man5.useChan)(!het && (cau > 0 || go) ? "Bạn đang làm dở bộ từ này. Nếu thoát ra, kết quả lượt này sẽ không được lưu." : null);
    (0, import_react4.useEffect)(() => {
      var _a;
      (_a = (ra ? tiep : o).current) == null ? void 0 : _a.focus();
    }, [cau, ra, mo2]);
    (0, import_react4.useEffect)(() => () => import_app5.A.tts.stop(), []);
    const kiemTra = () => {
      const dung = chuan2(go) === dap;
      setKq((k) => [...k, dung && mo2 === 0]);
      setRa(dung ? "ok" : "no");
      import_app5.A.tieng(dung ? "ok" : "no");
      (0, import_man5.tinhNgayHoc)();
      import_app5.A.tts.play(dap, null);
    };
    const goiY = () => {
      const n = Math.min(mo2 + 1, dap.length);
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
        import_app5.A.store.save();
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
      if (import_app5.A.modLocked("pic", so2 + 1)) import_app5.A.showModule("pic");
      else (0, import_man5.di)(`${GOC}/${import_app5.A.PIC_SETS[so2 + 1].id}`);
    };
    if (het) {
      const n = kq.filter(Boolean).length;
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        import_chung5.CuoiBai,
        {
          dung: n,
          ten: `Đúng ${n}/8 từ`,
          moc: n >= 7 ? ["win", "win"] : n >= 5 ? ["ok", "ok"] : ["sad", "meh"],
          giua: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "pic-sum", children: bai.words.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: kq[i] ? "ok" : "no", children: [
            w[0] + " ",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: w[1] })
          ] }, w[1])) }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: () => (0, import_man5.di)(GOC), children: "Danh sách bài" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: lamLai, children: "Làm lại" }),
            so2 + 1 < import_app5.A.PIC_SETS.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn b-r", "data-act": "nextset", onClick: baiSau, children: [
              "Bài tiếp ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "next", s: 16 })
            ] }) : null
          ]
        }
      ) });
    }
    const [hinh, , nghia] = bai.words[cau];
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "card pad pic-q", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => (0, import_man5.di)(GOC), children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "muted", children: `Bài ${so2 + 1} · ${bai.name} · ${cau + 1}/8` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bar", style: { height: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: Math.round(cau / 8 * 100) + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "pic-art", role: "img", "aria-label": "Hình minh họa: " + nghia, children: hinh }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "muted pic-vi", children: [
        "Nghĩa: ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: nghia }),
        ` · ${dap.replace(/ /g, "").length} chữ cái`
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "pic-boxes", "aria-hidden": "true", children: dap.split("").map((c, i) => c === " " ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { className: "sp" }, i) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { children: i < mo2 || ra ? c : "" }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
      ra ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_chung5.KetQuaCau, { dung: ra === "ok", hat: cau, children: [
        ra === "ok" ? "Chính xác: " : "Đáp án: ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: dap })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "chips", children: ra ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { ref: tiep, className: "btn b-r", "data-act": "next", onClick: sangCau, children: [
        "Tiếp tục ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "next", s: 16 })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn b-o", "data-act": "hint", onClick: goiY, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "bulb", s: 16 }),
          " Gợi ý"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn b-o", "data-act": "say", onClick: () => import_app5.A.tts.play(dap, null), children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "ear", s: 16 }),
          " Nghe"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "btn b-r", "data-act": "check", onClick: kiemTra, children: "Kiểm tra" })
      ] }) })
    ] }) });
  }
  (0, import_man5.dangKy)("pic", (id) => {
    let so2 = id ? import_app5.A.PIC_SETS.findIndex((s) => s.id === id) : -1;
    if (so2 >= 0 && import_app5.A.modLocked("pic", so2)) {
      import_app5.A.lockedLink("pic");
      so2 = -1;
    }
    return {
      title: "Nhìn tranh gõ từ vựng",
      crumb: ["#/module", "Module khác"],
      edit: () => "#/nhin-tranh",
      than: so2 < 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DanhSach4, {}) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LamBai, { so: so2 })
    };
  });

  // man/module/Shadowing.tsx
  var import_react5 = __toESM(require_react());
  var import_app6 = __toESM(require_app());
  var import_chung6 = __toESM(require_chung());
  var import_man6 = __toESM(require_man());
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var GOC2 = "#/module/shadowing";
  var diem2 = () => {
    const s = import_app6.A.store.get();
    return s.shadowBest = s.shadowBest || {};
  };
  var doc = (t4, xong) => {
    const ok = import_app6.A.tts.play(t4, xong);
    if (!ok) import_app6.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
    return ok;
  };
  function DanhSach5() {
    (0, import_man6.useDuLieu)();
    const [loc, setLoc] = (0, import_react5.useState)("all");
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_chung6.DauTrang,
        {
          tren: "Module · Shadowing",
          ten: "Nghe, nói theo, nghe lại",
          phu: "Mỗi bài có 5 câu mẫu cho phần Nói. Bạn ghi âm nói theo rồi nghe lại để so sánh. Bản ghi âm chỉ ở trên máy của bạn."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_chung6.KhungModule,
        {
          id: "shadow",
          thu: `${import_app6.A.MODULES.shadow.trial} bài đầu`,
          moi: `miễn phí. Mở khóa cả ${import_app6.A.SHADOW.length} bài với giá ${import_app6.A.money(import_app6.A.MODULES.shadow.price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.LocDoKho, { ds: import_app6.A.SHADOW, muc: (x) => x.lv, dang: loc, doi: setLoc }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid g-other", children: import_app6.A.SHADOW.map((x, i) => {
        if (!import_app6.A.diffOk(loc, x.lv)) return null;
        const khoa = import_app6.A.modLocked("shadow", i), b = diem2()[x.id];
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            className: "card sh-set" + (khoa ? " locked" : ""),
            ...khoa ? { "data-buymod": "shadow" } : { "data-go": `${GOC2}/${x.id}`, onClick: () => (0, import_man6.di)(`${GOC2}/${x.id}`) },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag t-gray", children: import_app6.A.diff(x.lv).name }),
                khoa ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.NhanKhoa, {}) : b != null ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "check", s: 12 }),
                  ` ${b}/5 giống mẫu`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag t-gray", children: "5 câu" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: `Bài ${i + 1} · ${x.name}` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { className: "muted", children: `“${x.s[0]}”` })
            ]
          },
          x.id
        );
      }) })
    ] });
  }
  function LamBai2({ so: so2 }) {
    const bai = import_app6.A.SHADOW[so2], [cau, setCau] = (0, import_react5.useState)(0), [an, setAn] = (0, import_react5.useState)(false), [tt, setTt] = (0, import_react5.useState)("nghi"), [ban, setBan] = (0, import_react5.useState)(null), [cham, setCham] = (0, import_react5.useState)([]);
    const may = (0, import_react5.useRef)(null), tieng = (0, import_react5.useRef)(null), banRef = (0, import_react5.useRef)(null), con = (0, import_react5.useRef)(true), dangXin = (0, import_react5.useRef)(false), cauNay = (0, import_react5.useRef)(0);
    cauNay.current = cau;
    (0, import_man6.useChan)(tt === "ghi" ? "Bạn đang ghi âm. Nếu thoát ra, bản ghi này sẽ bị xóa." : null);
    const xoaBan = () => {
      if (banRef.current) URL.revokeObjectURL(banRef.current);
      banRef.current = null;
    };
    const dung = () => {
      var _a, _b;
      import_app6.A.tts.stop();
      setTt((t4) => t4 === "mau" ? "nghi" : t4);
      (_a = tieng.current) == null ? void 0 : _a.pause();
      tieng.current = null;
      if (((_b = may.current) == null ? void 0 : _b.state) === "recording") may.current.stop();
    };
    (0, import_react5.useEffect)(() => {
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
        import_app6.A.toast("Trình duyệt chưa cho ghi âm. Bạn vẫn có thể nói theo mẫu.");
        return;
      }
      dangXin.current = true;
      try {
        const luong = await navigator.mediaDevices.getUserMedia({ audio: true }), tat = () => luong.getTracks().forEach((t4) => t4.stop());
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
        import_app6.A.toast("Chưa có quyền dùng micro. Bạn cho phép micro trong trình duyệt nhé.");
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
        tieng.current = new Audio(banRef.current);
        tieng.current.play().catch(() => {
        });
      });
    };
    const sangCau = () => {
      dung();
      may.current = null;
      if (cham[cau] != null) (0, import_man6.tinhNgayHoc)();
      xoaBan();
      setBan(null);
      setCau(cau + 1);
      setTt("nghi");
      if (cau + 1 >= bai.s.length) {
        const D = diem2();
        D[bai.id] = Math.max(D[bai.id] || 0, cham.filter((r) => r === 2).length);
        import_app6.A.store.save();
      }
    };
    const ve3 = () => (0, import_man6.di)(GOC2);
    const baiSau = () => {
      if (import_app6.A.modLocked("shadow", so2 + 1)) import_app6.A.showModule("shadow");
      else (0, import_man6.di)(`${GOC2}/${import_app6.A.SHADOW[so2 + 1].id}`);
    };
    if (cau >= bai.s.length) {
      const n = cham.filter((r) => r === 2).length;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_chung6.CuoiBai, { dung: n, ten: `${n}/5 câu giống mẫu`, moc: n >= 4 ? ["win", "win"] : n >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: ve3, children: "Danh sách bài" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
        so2 + 1 < import_app6.A.SHADOW.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn b-r", "data-act": "nextset", onClick: baiSau, children: [
          "Bài tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "next", s: 16 })
        ] }) : null
      ] }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad shd", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: ve3, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "muted", children: `Bài ${so2 + 1} · ${bai.name} · ${cau + 1}/5` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "bar", style: { height: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { style: { width: cau * 20 + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "shd-line" + (an ? " blur" : ""), "aria-live": "polite", children: [
        an ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "vh", children: "Câu đang ẩn" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { "aria-hidden": an || void 0, children: bai.s[cau] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "shd-opts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "sh-tog", "data-act": "hide", "aria-pressed": an, onClick: () => setAn(!an), children: an ? "Hiện câu" : "Ẩn câu (nghe không nhìn)" }),
        import_app6.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tts-spd-l", children: [
          "Tốc độ đọc ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.TocDoDoc, {})
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "shd-steps", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "shd-step", "data-act": "listen", onClick: nghe2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: tt === "mau" ? "Đang phát…" : "Nghe mẫu" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: "Nghe kỹ nhịp và trọng âm" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "shd-step" + (tt === "ghi" ? " rec" : ""), "data-act": "rec", onClick: ghi2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: tt === "ghi" ? "■ Dừng ghi âm" : ban ? "Ghi âm lại" : "Ghi âm nói theo" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: tt === "ghi" ? "Đang ghi, nói xong bấm dừng" : "Bấm và nói theo câu mẫu" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "shd-step", "data-act": "compare", disabled: !ban, onClick: soSanh, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "3" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: "So sánh" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: "Phát mẫu rồi phát giọng bạn" })
        ] })
      ] }),
      ban ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "shd-rate", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: "Bạn thấy giống mẫu chưa?" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "chips", children: ["Chưa giống", "Gần giống", "Giống rồi"].map((x, k) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", style: { fontSize: 13.5 }, children: "Mẹo: nói cùng lúc hoặc ngay sau mẫu, bắt chước cả chỗ ngắt và lên xuống giọng." }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn b-r", "data-act": "next", onClick: sangCau, children: [
        (cau < 4 ? "Câu tiếp" : "Xong bài") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "next", s: 16 })
      ] }) })
    ] }) });
  }
  (0, import_man6.dangKy)("shadow", (id) => {
    let so2 = id ? import_app6.A.SHADOW.findIndex((x) => x.id === id) : -1;
    if (id && so2 < 0) return null;
    if (id && import_app6.A.modLocked("shadow", so2)) {
      import_app6.A.lockedLink("shadow");
      so2 = -1;
    }
    return { title: "Shadowing", crumb: ["#/module", "Module khác"], edit: () => "#/shadowing", than: so2 < 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(DanhSach5, {}) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(LamBai2, { so: so2 }) };
  });

  // man/module/CauMau.tsx
  var import_react6 = __toESM(require_react());
  var import_app7 = __toESM(require_app());
  var import_chung7 = __toESM(require_chung());
  var import_man7 = __toESM(require_man());
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var GOC3 = "#/module/cau-mau";
  var SO_CAU = 4;
  var diem3 = () => {
    const s = import_app7.A.store.get();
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
  var deMoi = (p2) => xao(p2).slice(0, SO_CAU).map(([mau, nghia]) => {
    const cum = chia(mau);
    return { mau, nghia, cum, kho: xao(cum.map((_, i) => i)) };
  });
  function DanhSach6() {
    (0, import_man7.useDuLieu)();
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        import_chung7.DauTrang,
        {
          tren: "Module · Câu mẫu Writing",
          ten: "Câu mẫu nên biết cho thư và bài luận",
          phu: `${import_app7.A.PHRASES.length} nhóm, mỗi nhóm có 6 câu mẫu kèm nghĩa và cách dùng. Học xong, bạn làm bài ghép câu để nhớ lâu hơn.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        import_chung7.KhungModule,
        {
          id: "phrase",
          thu: `${import_app7.A.MODULES.phrase.trial} nhóm đầu`,
          moi: `miễn phí. Mở khóa cả ${import_app7.A.PHRASES.length} nhóm với giá ${import_app7.A.money(import_app7.A.MODULES.phrase.price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid g-other", children: import_app7.A.PHRASES.map((x, i) => {
        const khoa = import_app7.A.modLocked("phrase", i), b = diem3()[x.id];
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "button",
          {
            className: "card ph-set" + (khoa ? " locked" : ""),
            ...khoa ? { "data-buymod": "phrase" } : { "data-go": `${GOC3}/${x.id}`, onClick: () => (0, import_man7.di)(`${GOC3}/${x.id}`) },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-gray", children: x.use }),
                khoa ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.NhanKhoa, {}) : b != null ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "check", s: 12 }),
                  ` Ghép đúng ${b}/4`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-gray", children: "6 câu" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `Nhóm ${i + 1} · ${x.name}` }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "muted", children: x.p[0][0] })
            ]
          },
          x.id
        );
      }) })
    ] });
  }
  function MotNhom({ so: so2 }) {
    const nhom2 = import_app7.A.PHRASES[so2], [de, setDe] = (0, import_react6.useState)(null), [luot2, setLuot] = (0, import_react6.useState)(0);
    (0, import_react6.useEffect)(() => () => import_app7.A.tts.stop(), []);
    const lam = () => {
      setDe(deMoi(nhom2.p));
      setLuot(luot2 + 1);
    };
    if (de)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(GhepCau, { de, so: so2, xem: () => setDe(null), lamLai: lam }, luot2) });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => (0, import_man7.di)(GOC3), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", children: `Nhóm ${so2 + 1} · ${nhom2.name} · ${nhom2.use}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "ph-list", children: nhom2.p.map(([mau, nghia, dung]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: mau }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: nghia })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ph-act", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-gray", children: dung }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "nt-ib", "data-say": mau, "aria-label": "Nghe câu", onClick: () => import_app7.A.tts.play(mau), children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "ear", s: 16 }) })
        ] })
      ] }, mau)) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-r", "data-act": "ex", onClick: lam, children: [
        "Làm bài ghép câu ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "next", s: 16 })
      ] }) })
    ] }) });
  }
  function GhepCau({ de, so: so2, xem, lamLai }) {
    const [i, setI] = (0, import_react6.useState)(0), [dung, setDung] = (0, import_react6.useState)(0), [ghep, setGhep] = (0, import_react6.useState)([]), [ra, setRa] = (0, import_react6.useState)(null), hen2 = (0, import_react6.useRef)(0);
    (0, import_man7.useChan)(i < de.length && (i > 0 || ghep.length) ? "Bạn đang làm dở bài ghép câu. Nếu thoát ra, lượt này sẽ không được tính." : null);
    (0, import_react6.useEffect)(() => () => clearTimeout(hen2.current), []);
    if (i >= de.length) {
      const sau = so2 + 1, baiSau = () => {
        if (import_app7.A.modLocked("phrase", sau)) import_app7.A.showModule("phrase");
        else (0, import_man7.di)(`${GOC3}/${import_app7.A.PHRASES[sau].id}`);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_chung7.CuoiBai, { dung, ten: `Ghép đúng ${dung}/4 câu`, moc: dung >= 3 ? ["win", "win"] : dung >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-o", "data-act": "learn", onClick: xem, children: "Xem lại câu mẫu" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-o", "data-act": "ex", onClick: lamLai, children: "Làm lại" }),
        sau < import_app7.A.PHRASES.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-r", "data-act": "nextset", onClick: baiSau, children: [
          "Nhóm tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "next", s: 16 })
        ] }) : null
      ] });
    }
    const c = de[i], cauGhep = ghep.map((k) => c.cum[k]).join(" ");
    const kiemTra = () => {
      const ok = cauGhep === c.mau;
      setRa(ok ? "ok" : "no");
      if (ok) setDung(dung + 1);
      (0, import_man7.tinhNgayHoc)();
      if (import_app7.A.tieng(ok ? "ok" : "no")) hen2.current = window.setTimeout(() => import_app7.A.tts.play(c.mau), 500);
      else import_app7.A.tts.play(c.mau);
    };
    const sangCau = () => {
      clearTimeout(hen2.current);
      setI(i + 1);
      setGhep([]);
      setRa(null);
      if (i + 1 >= de.length) {
        const D = diem3(), id = import_app7.A.PHRASES[so2].id;
        D[id] = Math.max(D[id] || 0, dung);
        import_app7.A.store.save();
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad stack ph-ex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "learn", onClick: xem, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "back" }),
          " Câu mẫu"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", children: `Ghép câu ${i + 1}/4` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "bar", style: { height: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { style: { width: i * 25 + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "ph-vi", children: c.nghia }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ph-built" + (ra ? " " + ra : ""), "aria-live": "polite", children: ghep.length ? ghep.map((k, j) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "ph-chip on", "data-un": j, disabled: !!ra, onClick: () => setGhep(ghep.filter((x) => x !== k)), children: c.cum[k] }, k)) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", children: "Bấm các cụm bên dưới theo đúng thứ tự" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ph-pool", children: c.kho.filter((k) => !ghep.includes(k)).map((k) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "ph-chip", "data-pick": k, disabled: !!ra, onClick: () => setGhep((g) => g.includes(k) ? g : [...g, k]), children: c.cum[k] }, k)) }),
      ra ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_chung7.KetQuaCau, { dung: ra === "ok", hat: i, children: [
          ra === "ok" ? "Chính xác: " : "Câu đúng: ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: c.mau })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-r", "data-act": "exnext", onClick: sangCau, children: [
          "Tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "next", s: 16 })
        ] }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "chips", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-o", "data-act": "clear", disabled: !ghep.length, onClick: () => setGhep([]), children: "Xóa" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-r", "data-act": "check", disabled: ghep.length !== c.cum.length, onClick: kiemTra, children: "Kiểm tra" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "vh", children: cauGhep })
    ] });
  }
  (0, import_man7.dangKy)("phrases", (id) => {
    let so2 = id ? import_app7.A.PHRASES.findIndex((x) => x.id === id) : -1;
    if (id && so2 < 0) return null;
    if (id && import_app7.A.modLocked("phrase", so2)) {
      import_app7.A.lockedLink("phrase");
      so2 = -1;
    }
    return so2 < 0 ? { title: "Câu mẫu Writing", crumb: ["#/module", "Module khác"], edit: () => "#/cau-mau", than: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(DanhSach6, {}) } : { title: "Câu mẫu · " + import_app7.A.PHRASES[so2].name, crumb: [GOC3, "Câu mẫu Writing"], edit: () => "#/cau-mau", than: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MotNhom, { so: so2 }) };
  });

  // man/hoc-vien/SoCauSai.tsx
  var import_react7 = __toESM(require_react());
  var import_app8 = __toESM(require_app());
  var import_chung8 = __toESM(require_chung());
  var import_html4 = __toESM(require_html());
  var import_man8 = __toESM(require_man());
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var doc2 = () => ({ ses: "all", sk: "all", st: "open", ...JSON.parse(sessionStorage.getItem("itts-mk") || "{}") });
  function SoCauSai({ cid }) {
    (0, import_man8.useDuLieu)();
    const M = import_app8.A.mistakes, giu = (0, import_man8.useGiuCho)(), [luu, datLuu] = (0, import_react7.useState)(doc2), SS = import_app8.A.sessionsOf(cid).filter((S) => M.items(S).length), f = luu.ses !== "all" && !SS.some((S) => S.id === luu.ses) ? { ...luu, ses: "all" } : luu, list = (f.ses === "all" ? SS : SS.filter((S) => S.id === f.ses)).flatMap((S) => M.items(S)), open = M.sum(list.filter((x) => x.st === "open")), mot = f.ses !== "all" ? import_app8.A.findSession(f.ses) : void 0, dau2 = SS.find((S) => M.count(S)), h = M.listHTML(list, f, "all");
    (0, import_man8.useNghe)("click", (e) => {
      const b = e.target.closest("[data-mkf]");
      if (!b) return;
      const [, k, v] = b.dataset.mkf.match(/^(\w+):(.*)$/s), moi = { ...f, ...k === "sk" ? {} : { sk: "all" }, [k]: v };
      sessionStorage.setItem("itts-mk", JSON.stringify(moi));
      giu(b, () => datLuu(moi));
    });
    (0, import_react7.useLayoutEffect)(() => {
      document.querySelectorAll("#view .ws-list details").forEach((d) => d.open = d.matches(".ws-card:first-child"));
    }, [h]);
    const nut = !open ? null : mot ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-r", "data-mk": `all:${mot.id}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "redo", s: 16 }),
      ` Sửa câu sai Bài ${mot.no} `,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", { className: "ws-badge", children: open })
    ] }) : dau2 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-r", "data-mk": `all:${dau2.id}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "redo", s: 16 }),
      " " + import_app8.A.uiTx("wsRedo", { n: M.count(dau2), b: dau2.no })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "stack ws-page", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        import_chung8.DauTrang,
        {
          tour: "ws-head",
          mood: "think",
          tren: import_app8.A.courseName(import_app8.A.findCourse(cid)),
          ten: "Sổ câu sai",
          phu: "Đây là những câu bạn đã làm sai trong các bài học, kèm đáp án và giải thích. Khi bạn làm lại đúng, câu đó sẽ chuyển sang Đã xong.",
          ben: nut
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html4.Html, { h: import_app8.A.wrongTabs("l", cid) }),
      SS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "ws-f", children: [["all", "Mọi bài học"], ...SS.map((S) => [S.id, "Bài " + S.no])].map(([k, t4]) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "ws-chip", "data-mkf": `ses:${k}`, "aria-pressed": f.ses === k, children: t4 }, k)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html4.Html, { h }) })
    ] });
  }
  (0, import_man8.dangKy)("mistakes", (cid0) => {
    const cid = cid0 || import_app8.A.MAIN_COURSE;
    return {
      title: "Sổ câu sai",
      crumb: ["#/khoa-hoc/" + cid, import_app8.A.courseName(import_app8.A.findCourse(cid))],
      edit: () => "#/khung-gio-mentor",
      path: () => import_app8.A.url.mistakes(cid),
      than: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SoCauSai, { cid })
    };
  });

  // man/hoc-vien/TienDo.tsx
  var import_react8 = __toESM(require_react());
  var import_app9 = __toESM(require_app());
  var import_chung9 = __toESM(require_chung());
  var import_duong = __toESM(require_duong());
  var import_html5 = __toESM(require_html());
  var import_man9 = __toESM(require_man());
  var import_manh = __toESM(require_manh());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var KHOA2 = "itts-prog-c";
  function chonChang() {
    const L = import_app9.A.tienDo.ky(), e = sessionStorage.getItem("itts-ex");
    let cid = sessionStorage.getItem(KHOA2);
    const k = L.find((c) => c.id === cid);
    if (e && (!k || k.exam !== e)) {
      const C2 = L.filter((c) => c.exam === e);
      cid = (C2.find((c) => c.id === import_app9.A.myCourse()) || C2.find((c) => import_app9.A.courseAccess(c.id) === "on") || C2[0] || { id: cid }).id;
    }
    if (L.some((c) => c.id === cid)) return cid;
    return (L.find((c) => c.id === import_app9.A.myCourse()) || L.find((c) => c.id === import_app9.A.MAIN_COURSE) || L[0] || { id: "" }).id;
  }
  function KyNang({ sk }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "skill-rows", children: Object.entries(sk).map(([k, [dung, tong]]) => {
      const m = import_app9.A.skillMeta[k], du = tong >= 5, v = du ? Math.round(dung / tong * 100) : 0;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "skill-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "nm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "ico", style: { width: 30, height: 30, borderRadius: 8, background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: m.icon, s: 15 }) }),
          m.name
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { style: { width: v + "%", background: m.color } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "v", children: du ? v + "%" : "–" })
      ] }, k);
    }) });
  }
  function KyNangTrong({ ky }) {
    const L = (ky === "APTIS" ? ["core"] : []).concat(["listening", "reading", "writing", "speaking"]).flatMap((k) => {
      const P = import_app9.A.PRACTICE.filter((x) => x.skill === k && import_app9.A.examOf(x) === ky);
      return P.length ? [{ k, m: import_app9.A.skMeta(k), T: P.find((x) => import_app9.A.guestCan("p", x.id)) }] : [];
    });
    if (L.length < 2) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: import_app9.A.uiTx("hzSkill") }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "hz-next hz-sk", children: L.map(({ k, m, T: T2 }) => {
        const ruot = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: m.icon, s: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: m.name }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { className: "bar" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: import_app9.A.uiTx("hzNoScore") }),
          T2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
            import_app9.A.uiTx("hzTry1") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 14 })
          ] }) : null
        ] });
        return T2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: import_app9.A.url.exam(T2.id), className: "card hz-n", children: ruot }, k) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "card hz-n", children: ruot }, k);
      }) })
    ] });
  }
  var coKyNang = (ky) => new Set(import_app9.A.PRACTICE.filter((x) => import_app9.A.examOf(x) === ky && /^(core|listening|reading|writing|speaking)$/.test(x.skill)).map((x) => x.skill)).size > 1;
  function diem4(t4) {
    if (t4.score10 == null) return t4.trang ? import_app9.A.uiTx("histTrang") : t4.skill === "speaking" ? "Đã nói" : t4.words + " từ";
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      t4.n ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "muted", children: import_app9.A.uiTx("histRaw", { dung: import_app9.A.num1(t4.r), tong: t4.n }) }),
        " "
      ] }) : null,
      import_app9.A.num1(t4.score10) + "/10",
      t4.phan ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "muted", children: import_app9.A.uiTx("histPhan") })
      ] }) : null
    ] });
  }
  function LichSu({ ds }) {
    const PT = import_app9.A.pager("tests", ds);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad stack pg-sec", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "row", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "pg-h3", children: "Lịch sử luyện tập & thi thử" }) }),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "hist", "data-pgl": "tests", children: PT.rows.map((t4) => {
          const u = import_app9.A.tienDo.link(t4), canThiep = !!t4.flags && import_app9.A.clk.cheated(t4.flags);
          const ruot = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
              t4.title,
              t4.flags ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { className: `tag ${canThiep ? "t-red" : "t-gray"} clk-tag`, title: import_app9.A.clk.text(t4.flags), children: canThiep ? "Có can thiệp" : "Rời trang" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: new Date(t4.date).toLocaleDateString("vi-VN") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("b", { children: [
              diem4(t4),
              u ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 14 }) : null
            ] })
          ] });
          const k = ds.indexOf(t4);
          return u ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: u, children: ruot }, k) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { children: ruot }, k);
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html5.Html, { h: PT.html })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: import_app9.A.uiTx("progNoHist") })
    ] });
  }
  function TienDo() {
    (0, import_man9.useDuLieu)();
    const giu = (0, import_man9.useGiuCho)(), [cid, datCid] = (0, import_react8.useState)(chonChang), owned = import_app9.A.tienDo.ky(), st = import_app9.A.store.get(), c = owned.find((x) => x.id === cid), tests = st.tests || [];
    const doi = (id, nut) => {
      sessionStorage.setItem(KHOA2, id);
      import_app9.A.pickExam((import_app9.A.findCourse(id) || { exam: "" }).exam);
      giu(nut, () => datCid(id));
    };
    const ky = c ? c.exam : import_app9.A.startExam(), kyCua = (t4) => {
      const T2 = import_app9.A.PRACTICE.find((x) => x.id === t4.id);
      return T2 ? import_app9.A.examOf(T2) : "VSTEP";
    }, coDe = import_app9.A.PRACTICE.some((x) => import_app9.A.examOf(x) === ky), coThi = import_app9.A.MOCKS.some((x) => import_app9.A.examOf(x) === ky), de = tests.filter((t4) => t4.skill !== "mock" && !t4.phan && kyCua(t4) === ky), coDiem = de.filter((t4) => t4.score10 != null), tb = coDiem.length ? coDiem.reduce((a, t4) => a + t4.score10, 0) / coDiem.length : null, moi = !tests.length && !Object.keys(st.lessons || {}).length;
    if (!c && moi) {
      const H2 = import_app9.A.heroCta();
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          import_chung9.MoDau,
          {
            mood: "hi",
            ten: import_app9.A.uiTx("hzFirst"),
            phu: import_app9.A.uiTx(coDe ? "progFresh" : "progFreshLes"),
            nut: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-r", href: H2.href, children: H2.btn }),
              coDe ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-o", href: "#/luyen-tap", children: import_app9.A.uiTx("hzPrac") }) : null
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(KyNangTrong, { ky })
      ] });
    }
    let hero = null, oThi = null, kyNang = null;
    if (c) {
      const cs = import_app9.A.sessionsOf(c.id), quyen = import_app9.A.courseAccess(c.id), nx = quyen === "on" ? cs.find((x) => !import_app9.A.sessionStats(x).done) : void 0, chuoi = import_app9.A.store.streak(), ten = import_app9.A.courseName(c);
      const chon = owned.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "pg-csel", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Chọn chặng" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("select", { className: "mk-sel", "data-pcs": "", value: cid, onChange: (e) => doi(e.target.value, e.target), children: owned.map((x) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: x.id, children: import_app9.A.courseName(x) }, x.id)) })
      ] }) : owned.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "pg-ctabs", role: "tablist", "aria-label": "Chọn chặng", children: owned.map((x) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { role: "tab", "data-pc": x.id, "aria-selected": x.id === cid, onClick: (e) => doi(x.id, e.currentTarget), children: import_app9.A.courseName(x) }, x.id)) }) : ten;
      hero = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        import_chung9.MoDau,
        {
          mood: "happy",
          tren: chon,
          ten: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            import_app9.A.courseDoneN(c),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "/" + import_app9.A.courseTotalN(c) }),
            " " + import_app9.A.uiTx("hzSes")
          ] }),
          phu: nx ? import_app9.A.uiTx("hzNextIs", { n: nx.no, ten: nx.title }) : null,
          giua: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_duong.DuongNho, { c, cur: nx, chu: import_app9.A.courseDoneTx(c), anChu: true, khoa: quyen !== "on" }),
          nut: nx || quyen === "exp" || chuoi > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            nx ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "btn b-r", href: import_app9.A.url.lesson(nx.id), children: [
              import_app9.A.uiTx(import_app9.A.sessionStats(nx).started ? "hzGoOn" : "hzStart") + " ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 18 })
            ] }) : quyen === "exp" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "btn b-r", "data-renew": c.id, children: (0, import_app9.chu)("mapRenew", "Gia hạn") }) : null,
            chuoi > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: "hz-tip", "data-streak": "", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "flame", s: 16 }),
              " " + import_app9.A.uiTx("hzStreak", { n: chuoi })
            ] }) : null
          ] }) : null
        }
      );
      if (!tests.some((t4) => t4.score10 != null) && !cs.some((x) => import_app9.A.sessionStats(x).started))
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          hero,
          coKyNang(ky) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(KyNangTrong, { ky }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad hz-wait", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "chart", s: 28 }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: import_app9.A.uiTx("hzNoData") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: import_app9.A.uiTx(coDe ? "hzNoDataS" : "progFreshLes") })
            ] }),
            coDe ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-o", href: "#/luyen-tap", children: import_app9.A.uiTx("hzPrac") }) : null
          ] })
        ] });
      const thi = tests.filter((t4) => {
        if (t4.skill !== "mock" || t4.score10 == null || t4.phan) return false;
        const M = import_app9.A.MOCKS.find((x) => x.id === t4.id);
        return M ? import_app9.A.examOf(M) === c.exam : c.exam === "VSTEP";
      });
      const rutGon = tests.some((t4) => {
        const M = t4.skill === "mock" && t4.phan ? import_app9.A.MOCKS.find((x) => x.id === t4.id) : void 0;
        return !!M && import_app9.A.examOf(M) === c.exam;
      });
      if (coThi && tests.some((t4) => t4.skill === "mock" && (t4.score10 != null || t4.phan)))
        oThi = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "card kpi", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: `Thi thử ${c.exam} gần nhất` }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: thi.length ? import_app9.A.num1(thi[0].score10) : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: thi.length ? thi.length + " lần thi" : import_app9.A.uiTx(rutGon ? "kpMkPhan" : "kpMk0") })
        ] });
      kyNang = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad stack pg-sk", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "pg-h3", children: "Kỹ năng trong bài học " + ten }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted pg-note", children: "Tỷ lệ đúng trong những câu bạn đã làm." }),
        cs.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(KyNang, { sk: import_app9.A.tienDo.kyNang(cs) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: "Chặng này chưa mở bài nào. Số liệu sẽ hiện khi bạn bắt đầu học." })
      ] });
    }
    const dau2 = ky === "VSTEP" && !!import_app9.A.loTrinh.tienTri(), s1 = import_app9.A.sessionsOf(cid || import_app9.A.myCourse() || import_app9.A.MAIN_COURSE)[0];
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      hero,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "stack pg-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Tổng quan" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pg-top" + (dau2 ? "" : " no-odds"), children: [
          dau2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "card pad pg-odds", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_manh.NhaTienTri, {}) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "kpis pg-kpis", children: [
            oThi,
            !coDe || c && tb == null ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "card kpi", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: `Điểm luyện tập ${ky} trung bình` }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: tb == null ? "—" : import_app9.A.num1(tb) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: tb == null ? "Chưa làm đề nào" : de.length + " đề" })
            ] }),
            hero ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "card kpi kpi-btn", "data-streak": "", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
                "Chuỗi ngày học ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "kpi-ic", style: { color: "var(--org)" }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "flame", s: 14 }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: import_app9.A.store.streak() + " ngày" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Bấm để xem lịch" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "stack pg-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: import_app9.A.uiTx("hzSkill") }),
          coDe ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "muted", style: { fontSize: 14 }, href: "#/luyen-tap", children: "Mở Luyện tập" }) : null
        ] }),
        moi ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Be, { mood: "think", s: 64 }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: import_app9.A.uiTx(coDe ? "progFresh" : "progFreshLes") }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8 }, children: [
            s1 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-r", href: import_app9.A.url.lesson(s1.id), children: "Học Bài 1" }) : null,
            coDe ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn " + (s1 ? "b-o" : "b-r"), href: "#/luyen-tap", children: "Làm đề luyện" }) : null
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pg-two", children: [
          import_app9.A.weakCard && import_app9.A.myExams(import_app9.A.examList()).includes("VSTEP") && import_app9.A.weakTypes().some((x) => x.n) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html5.Html, { h: import_app9.A.weakCard() }) : null,
          kyNang
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "stack pg-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Thói quen học" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: "Chung cho mọi chặng" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pg-two", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html5.Html, { h: import_app9.A.streakWeek ? import_app9.A.streakWeek() : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html5.Html, { h: import_app9.A.pace ? import_app9.A.pace.card() : "" })
        ] })
      ] }),
      coDe || coThi || tests.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LichSu, { ds: tests }) : null
    ] });
  }
  (0, import_man9.dangKy)("progress", () => ({ title: "Tiến độ học tập", edit: () => "#/quy-tac-hoc", than: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TienDo, {}) }));

  // man/hoc-vien/HoSo.tsx
  var import_react9 = __toESM(require_react());
  var import_app10 = __toESM(require_app());
  var import_chung10 = __toESM(require_chung());
  var import_html6 = __toESM(require_html());
  var import_man10 = __toESM(require_man());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var nho2 = { fontSize: 14 };
  var tieuDe = { fontSize: 18 };
  function Muc({ id, ve: ve3, ten, mo: mo2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { className: "pf-sec", id, open: mo2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("summary", { className: "hb-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: import_app10.A.icon[ve3] ? ve3 : "gear", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hb-tx", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: import_app10.A.uiTx(ten) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "next", s: 16 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "stack pf-body", children })
    ] });
  }
  function NutHaiLan({ act, ten, hoi: hoi2, lam }) {
    const [cho, datCho] = (0, import_react9.useState)(false), [ban, datBan] = (0, import_react9.useState)(false);
    (0, import_react9.useEffect)(() => {
      if (!cho || ban) return;
      const t4 = setTimeout(() => datCho(false), 6e3);
      return () => clearTimeout(t4);
    }, [cho, ban]);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
    ...o
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("label", { htmlFor: id, children: nhan }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { id, "data-f": f, defaultValue: gt || "", ...o }),
      phu
    ] });
  }
  function DauHoSo({ sua, doi }) {
    const p2 = import_app10.A.store.get().profile, u = import_app10.A.auth ? import_app10.A.auth.user() : null, t4 = import_app10.A.targetField();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad pf-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "avatar", children: (p2.name || "B").trim().charAt(0).toUpperCase() }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: { fontSize: 22 }, children: p2.name || "Học viên The Tutors" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted pf-goal", children: t4.set ? `Mục tiêu ${t4.exam} ${t4.val}` : import_app10.A.uiTx("noGoal") }),
        u ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted pf-acct", children: `${(0, import_app10.chu)("acctTitle", "Tài khoản")}: ${u.phone || u.id + (u.id === "admin" ? " · quản trị" : " · học viên mẫu")}` }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.titles ? import_app10.A.titles.chip() : "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pf-acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn b-o btn-sm", "data-act": "pfedit", "aria-expanded": sua, onClick: doi, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: sua ? "check" : "pen", s: 16 }),
          " " + (sua ? import_app10.A.uiTx("profEditDone", {}) || "Xong" : import_app10.A.uiTx("profEditBtn", {}) || "Cập nhật thông tin")
        ] }),
        u ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn b-link btn-sm", "data-logout": "", children: (0, import_app10.chu)("logoutBtn", "Đăng xuất") }) : null
      ] })
    ] });
  }
  function KhoaMau() {
    const O4 = import_app10.A.demoOwn(), D = import_app10.A.demoAdd(), n = D.mods.filter((x) => x in import_app10.A.MODULES).length;
    const dang = [O4.length ? O4.join(", ") : import_app10.A.uiTx("demoOwnNone", {})].concat(
      D.mt.length ? import_app10.A.uiTx("demoAddMt", {}) + " " + D.mt.map((k) => import_app10.A.uiTx("demoAdd_" + k, {})).join(", ") : [],
      n ? import_app10.A.uiTx("demoAddN", { n }) : []
    ).join(" · ");
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "hb-row pf-own", "data-demoown": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "book", s: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "hb-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: import_app10.A.uiTx("demoOwnRow", {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: dang })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "btn b-o btn-sm", children: import_app10.A.uiTx("demoOwnEdit", {}) })
    ] });
  }
  function FormThongTin() {
    const p2 = import_app10.A.store.get().profile;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack", id: "pf-info", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: tieuDe, children: "Thông tin học tập" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: import_app10.A.uiTx("profEditNote", {}) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "form", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O2, { id: "f-name", f: "name", nhan: "Tên hiển thị", gt: p2.name, placeholder: "Ví dụ: Lan", autoComplete: "nickname" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O2, { id: "f-full", f: "fullName", nhan: "Họ và tên đầy đủ", gt: p2.fullName, placeholder: "Ví dụ: Nguyễn Thị Lan", autoComplete: "name", maxLength: 60 }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O2, { id: "f-phone", f: "phone", nhan: "Số điện thoại", gt: p2.phone, type: "tel", inputMode: "tel", maxLength: 11, autoComplete: "tel" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          O2,
          {
            id: "f-email",
            f: "email",
            nhan: "Email",
            gt: p2.email,
            type: "email",
            autoComplete: "email",
            maxLength: 80,
            phu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "muted", children: "Dùng khi mua khóa và nhận biên nhận" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.targetInputs("f-target", "data-f", "Trình độ mục tiêu") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          O2,
          {
            id: "f-date",
            f: "examDate",
            nhan: "Ngày thi dự kiến",
            gt: p2.examDate,
            type: "date",
            phu: import_app10.A.hien("lotrinh") ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "pf-plan", href: "#/lo-trinh", children: "Xem lộ trình đến ngày thi ›" }) : null
          }
        )
      ] })
    ] });
  }
  function MauNhan() {
    const p2 = import_app10.A.store.get().profile;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "stack", style: { gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { style: nho2, children: "Màu nhấn" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "seg", role: "group", "aria-label": "Màu nhấn", children: [
        ["buddy", "Theo bé đồng hành"],
        ["brand", "Đỏ The Tutors"]
      ].map(([k, t4]) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          "data-bdtheme": k,
          "aria-pressed": (p2.bdTheme || "buddy") === k,
          onClick: () => {
            p2.bdTheme = k;
            import_app10.A.store.save();
            import_app10.A.applyBuddyTheme();
            import_app10.A.rerenderView();
          },
          children: t4
        },
        k
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "muted", style: { fontSize: 13 }, children: [
        "Khi chọn Theo bé, nút chính, mục đang chọn và khung chào sẽ có màu của ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.buddyName() }),
        ". Màu báo đúng, sai vẫn giữ nguyên."
      ] })
    ] });
  }
  function LienHe() {
    const C2 = import_app10.A.contact(), tel = String(C2.hotline || "").replace(/[^\d+]/g, ""), web = (u) => /^https?:\/\//.test(u || "");
    if (!(C2.hotline || C2.zalo || C2.email || (C2.branches || []).length)) return null;
    const ngoai = (href, t4) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href, target: "_blank", rel: "noopener", children: t4 });
    const fb = [C2.facebook, C2.facebook2].filter(web);
    const dong = [
      ["Hotline", tel ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: "tel:" + tel, children: C2.hotline }) : null],
      ["Zalo", C2.zalo ? ngoai("https://zalo.me/" + String(C2.zalo).replace(/[^\d]/g, ""), C2.zalo) : null],
      ["Email", C2.email ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: "mailto:" + C2.email, children: C2.email }) : null],
      ["Website", web(C2.website) ? ngoai(C2.website, C2.website.replace(/^https?:\/\//, "")) : null],
      ...fb.map((u, i) => [fb.length > 1 ? "Fanpage " + (i + 1) : "Fanpage", ngoai(u, u.replace(/^https?:\/\/(www\.)?/, ""))]),
      ...(C2.branches || []).filter(Boolean).map((b, i) => ["Cơ sở " + (i + 1), b])
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Muc, { id: "lien-he", ve: "phone", ten: "pfContact", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: `Cần hỗ trợ về khóa học, thanh toán hay đăng ký thi, bạn gọi hoặc nhắn cho ${C2.brand || "trung tâm"}.` }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "co-kv", children: dong.map(
        ([k, v]) => v ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "co-kv-r", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: k }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: v })
        ] }, k) : null
      ) }),
      C2.company ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "muted", children: C2.company }) : null
    ] });
  }
  function DuLieuCuaBan({ xong }) {
    const demo = !!(import_app10.A.demo && import_app10.A.demo.on()), u = import_app10.A.auth ? import_app10.A.auth.user() : null;
    const dong = (ten, tx, nut) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "row pf-dt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: tx })
      ] }),
      nut
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Muc, { id: "du-lieu", ve: "trash", ten: "pfData", children: [
      demo ? dong(
        "Dữ liệu mẫu",
        "Bản demo có sẵn tiến độ, câu sai, kết quả và đơn mua để bạn xem app hoạt động thế nào. Dữ liệu được làm mới mỗi ngày, nên những gì bạn làm hôm nay sẽ được thay bằng bộ mẫu vào ngày mai.",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          NutHaiLan,
          {
            act: "reset",
            ten: "Làm mới ngay",
            hoi: "Bấm lần nữa để làm mới",
            lam: () => {
              import_app10.A.demo.seed();
              import_app10.A.toast("Đã làm mới dữ liệu mẫu");
              xong();
            }
          }
        )
      ) : dong(
        "Xóa tiến độ học",
        "Xóa bài đã học và kết quả làm bài, không lấy lại được. Khóa đã mua, đơn hàng và ngày Mentor vẫn giữ nguyên.",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          NutHaiLan,
          {
            act: "reset",
            ten: "Xóa tiến độ",
            hoi: "Bấm lần nữa để xóa",
            lam: () => {
              import_app10.A.store.reset();
              import_app10.A.toast("Đã xóa tiến độ");
              xong();
            }
          }
        )
      ),
      u && u.phone ? dong(
        (0, import_app10.chu)("acctDel", "Gỡ tài khoản khỏi máy này"),
        (0, import_app10.chu)(
          "acctDelNote",
          "Thao tác này xóa họ tên, số điện thoại, mật khẩu và mọi tiến độ của tài khoản khỏi trình duyệt. Sau khi xóa thì không khôi phục được."
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          NutHaiLan,
          {
            act: "delacct",
            ten: (0, import_app10.chu)("acctDelBtn", "Xóa tài khoản"),
            hoi: (0, import_app10.chu)("acctDelSure", "Bấm lần nữa để gỡ"),
            lam: () => {
              const xoa = () => import_app10.A.auth.removeAccount();
              if (!import_app10.A.tk || !import_app10.A.tk.sync) return xoa();
              return Promise.race([import_app10.A.tk.sync(), new Promise((r) => setTimeout(r, 6e3))]).then(xoa, xoa);
            }
          }
        )
      ) : null
    ] });
  }
  function HoSo() {
    (0, import_man10.useDuLieu)();
    const [sua, datSua] = (0, import_react9.useState)(() => /thong-tin$/.test(import_app10.A.loc.hash)), [lan, datLan] = (0, import_react9.useState)(0), [moBe] = (0, import_react9.useState)(() => /ban-dong-hanh/.test(import_app10.A.loc.hash));
    (0, import_man10.useNghe)("change", (e) => {
      const t4 = e.target, f = t4.dataset.f;
      if (!f) return;
      import_app10.A.setProfile(f, t4.value);
      import_app10.A.toast("Đã lưu");
      import_app10.A.rerenderView();
    });
    const luc = import_app10.A.tk && import_app10.A.tk.savedAt ? import_app10.A.tk.savedAt() : 0, d = new Date(luc || 0), hai = (n) => String(n).padStart(2, "0");
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(DauHoSo, { sua, doi: () => datSua(!sua) }),
      import_app10.A.auth && import_app10.A.auth.who === "demo" && import_app10.A.demoOwnAsk ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(KhoaMau, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.ordCard ? import_app10.A.ordCard() : "" }),
      sua ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(FormThongTin, {}, lan) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.accountTable() }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.orderHistory ? import_app10.A.orderHistory() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.examRegCard ? import_app10.A.examRegCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.tkNote ? import_app10.A.tkNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: tieuDe, children: import_app10.A.uiTx("pfMore") }),
          luc ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: import_app10.A.uiTx("tkSaved", { luc: `${hai(d.getHours())}:${hai(d.getMinutes())} ${import_app10.A.fmtDate(d)}` }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "hb-l", children: [
          import_app10.A.auth && import_app10.A.auth.canPass ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "hb-row", "data-passdlg": "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "lock", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hb-tx", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: import_app10.A.uiTx("passT") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "next", s: 16 })
          ] }) : null,
          import_app10.A.titles && import_app10.A.titles.count ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "hb-row", href: import_app10.A.url.titles(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "award", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "hb-tx", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: import_app10.A.uiTx("pfTitles") }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: import_app10.A.uiTx("pfTitlesN", import_app10.A.titles.count()) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "next", s: 16 })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Muc, { id: "buddy", ve: "user", ten: "pfBuddy", mo: moBe, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: "Bạn đồng hành khen, chọc và động viên bạn trong bài học, tập viết và thi thử. Mỗi bé một giọng, đổi lúc nào cũng được. Bạn có thể đặt tên riêng cho bé, tên mới hiện ở mọi lời thoại (lưu trên máy này)." }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.buddyCards() })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Muc, { id: "giao-dien", ve: "gear", ten: "pfLook", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(MauNhan, {}),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html6.Html, { h: import_app10.A.tiengSw() })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(LienHe, {}),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            DuLieuCuaBan,
            {
              xong: () => {
                datLan(lan + 1);
                import_app10.A.rerenderView();
              }
            }
          )
        ] })
      ] }),
      import_app10.A.SHOW_ADMIN_LINK ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "pf-adm", href: "admin.html", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "gear", s: 18 }),
        " Trang quản trị"
      ] }) : null
    ] });
  }
  (0, import_man10.dangKy)("profile", () => ({
    title: "Hồ sơ",
    edit: () => /ban-dong-hanh/.test(import_app10.A.loc.hash) ? "#/ban-dong-hanh" : "#/thong-tin-trung-tam",
    than: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(HoSo, {})
  }));

  // man/hoc-vien/DanhHieu.tsx
  var import_app11 = __toESM(require_app());
  var import_chung11 = __toESM(require_chung());
  var import_html7 = __toESM(require_html());
  var import_man11 = __toESM(require_man());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  function Huy({ t: t4, s, mo: mo2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html7.Html, { h: import_app11.A.titles.medal(t4, s, mo2) });
  }
  function The2({ t: t4, ngay, deo }) {
    const T2 = import_app11.A.titles, p2 = ngay ? null : T2.prog(t4), ruot = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Huy, { t: t4, s: 64, mo: !ngay }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "tt-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: t4.title }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: ngay ? t4.desc || "" : T2.how(t4) }),
        ngay ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "tt-meta", children: [
          deo ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "tag t-grn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_chung11.Icon, { ve: "check", s: 13 }),
            " Đang đeo"
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "muted", children: `Nhận ngày ${import_app11.A.fmtDate(new Date(ngay))}` })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "tt-prog", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { style: { width: `${Math.round(p2.p * 100)}%` } }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "muted", children: p2.left })
        ] })
      ] })
    ] });
    return ngay || import_app11.A.adminMode && import_app11.A.adminMode() ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "button",
      {
        type: "button",
        className: `tt-card${ngay ? "" : " off"}${deo ? " on" : ""}`,
        "data-tt": t4.id,
        "aria-label": t4.title + (ngay ? ", xem lại và đeo" : ", xem trước"),
        onClick: () => T2.show(t4),
        children: ruot
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "tt-card off", children: ruot });
  }
  function DanhHieu() {
    var _a;
    (0, import_man11.useDuLieu)();
    const T2 = import_app11.A.titles, { got, wear, ds } = T2.boSuuTap(), dang = T2.worn(), co = ds.filter((t4) => got[t4.id]), chua = ds.filter((t4) => !got[t4.id]), gan = (_a = chua.map((t4) => ({ t: t4, p: T2.prog(t4).p })).sort((a, b) => b.p - a.p)[0]) == null ? void 0 : _a.t, nhom2 = (ten, L, tour) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "stack", style: { gap: 10 }, "data-tour-at": tour ? "titles-grid" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("h3", { className: "tt-h", children: [
        ten,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "muted", children: L.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "tt-grid", children: L.map((t4) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(The2, { t: t4, ngay: got[t4.id], deo: wear === t4.id }, t4.id)) })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "hero tt-hero", "data-tour-at": "titles-wear", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "tt-hero-m", children: dang ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Huy, { t: dang, s: 96 }) : gan ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Huy, { t: gan, s: 96, mo: true }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "stack", style: { gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "eyebrow", children: dang ? "Danh hiệu đang đeo" : "Bộ sưu tập danh hiệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: dang ? dang.title : co.length ? "Chọn một danh hiệu để đeo" : "Danh hiệu đầu tiên đang chờ bạn" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: dang ? "Danh hiệu này hiện cạnh tên bạn ở Hồ sơ và Trang chủ. Muốn đổi, bạn bấm vào danh hiệu khác bên dưới." : gan ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
            "Gần nhất: ",
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: gan.title }),
            `. ${T2.how(gan)}.`
          ] }) : "Khi học xong một bài, xong chặng hay đạt điểm thi thử, bạn sẽ nhận được danh hiệu." }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tt-count", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { style: { width: `${ds.length ? Math.round(co.length / ds.length * 100) : 0}%` } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: `${co.length}/${ds.length}` }),
              " danh hiệu"
            ] })
          ] })
        ] })
      ] }),
      ds.length ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_chung11.Be, { mood: "think", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "muted", children: "Trung tâm chưa mở danh hiệu nào. Khi có, danh hiệu sẽ hiện ở đây." })
      ] }),
      nhom2("Đã đạt", co, !chua.length),
      nhom2("Chưa đạt", chua, true)
    ] });
  }
  (0, import_man11.dangKy)("titles", () => ({ title: "Danh hiệu", crumb: [import_app11.A.url.profile(), "Hồ sơ"], edit: () => "#/danh-hieu-suu-tam", than: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DanhHieu, {}) }));

  // man/hoc-vien/BaiGiao.tsx
  var import_react10 = __toESM(require_react());
  var import_app12 = __toESM(require_app());
  var import_chung12 = __toESM(require_chung());
  var import_html8 = __toESM(require_html());
  var import_man12 = __toESM(require_man());
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var NHOM = [
    [["again", "todo"], "hbHwTodo"],
    [["sent"], "hbHwSent"],
    [["done"], "hbHwDone"]
  ];
  function mo(r) {
    const S = r.S, t4 = import_app12.A.hw.tasks(S).find((x) => x.id === r.t.id);
    if (t4 && !import_app12.A.sessionOpen(r.c.id, S.id)) return void import_app12.A.hw.xem(S, t4);
    import_app12.A.hw.go(S.id);
  }
  function BaiGiao() {
    (0, import_man12.useDuLieu)();
    const H2 = import_app12.A.hw;
    (0, import_react10.useEffect)(() => {
      const h = setTimeout(() => H2.pull(true), 0);
      return () => clearTimeout(h);
    }, []);
    if (!import_app12.A.sessionsFull()) {
      const nop = H2.cids(), own = import_app12.A.COURSES.find((c) => (c.owned || nop.includes(c.id)) && !import_app12.A.sessionsFull(c.id)), cho = own && import_app12.A.sessionsWait(own.id);
      if (cho) return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html8.Html, { h: cho });
    }
    const { tasks, docs } = import_app12.A.baiGiao(), nhieu = new Set([...tasks, ...docs].map((r) => r.c.id)).size > 1;
    if (!tasks.length && !docs.length) {
      const cta = import_app12.A.heroCta();
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.DauTrang, { dau: "", ten: import_app12.A.uiTx("hbHwT") }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Be, { mood: "happy", s: 72 }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted", children: import_app12.A.uiTx("hbHwNone") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: cta.href, children: cta.btn })
        ] })
      ] });
    }
    const dong = (r, ve3, ben) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: "hb-row", "data-hbhw": r.S.id, "data-hbt": r.t.id, onClick: () => mo(r), children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: ve3, s: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "hb-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: r.t.name }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: `${nhieu ? import_app12.A.courseName(r.c) + " · " : ""}Bài ${r.S.no} · ${r.S.title}` })
      ] }),
      ben,
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: "next", s: 16 })
    ] }, r.S.id + r.t.id), khoi = (ten, L) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "stack hb-g", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h3", { className: "pg-h3", children: [
        ten,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "muted", children: L.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "hb-l", children: L })
    ] }, ten) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.DauTrang, { ten: import_app12.A.uiTx("hbHwT"), phu: import_app12.A.uiTx("hbHwS") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card pad stack", children: [
        NHOM.map(
          ([g, ten]) => khoi(
            import_app12.A.uiTx(ten),
            tasks.filter((r) => g.includes(r.st[0])).sort((a, b) => g.indexOf(a.st[0]) - g.indexOf(b.st[0])).map(
              (r) => dong(r, "pen", r.x && r.x.gat && r.x.sc != null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { className: "hb-sc", children: `${H2.num(r.x.sc)}/${H2.num(r.x.max)}` }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html8.Html, { h: H2.tag(r.st) }))
            )
          )
        ),
        khoi(
          H2.tx("docs"),
          docs.map((r) => dong(r, "book", /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html8.Html, { h: H2.tag(r.x ? ["", "grn", H2.tx("docGot")] : ["", "amb", H2.tx("docTodo")]) })))
        )
      ] })
    ] });
  }
  (0, import_man12.dangKy)("homework", () => ({ title: import_app12.A.uiTx("hbHwT"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(BaiGiao, {}) }));

  // man/thi/DangKyThi.tsx
  var import_react11 = __toESM(require_react());
  var import_app14 = __toESM(require_app());
  var import_chung14 = __toESM(require_chung());
  var import_html9 = __toESM(require_html());
  var import_man13 = __toESM(require_man());

  // man/thi/chung.tsx
  var import_app13 = __toESM(require_app());
  var import_chung13 = __toESM(require_chung());
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var X = (k, v) => import_app13.A.uiTx(k, v);
  var NhanTT = ({ r }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-" + import_app13.A.thi.ST[r.status].tone, children: import_app13.A.thi.ST[r.status].name });
  function DayBuoc({ cls, L, cur, ...o }) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ol", { className: cls, ...o, children: L.map((t4, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: i < cur ? "done" : i === cur ? "cur" : "", "aria-current": i === cur ? "step" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("i", { children: i < cur ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "check", s: 12 }) : i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t4 })
    ] }, t4)) });
  }
  function TienTrinh({ r }) {
    const { ST, MAIN } = import_app13.A.thi;
    if (r.status === "cancelled") return null;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
    const { dmy, want, testOf } = import_app13.A.thi, co = r.date && ["registered", "scored", "agree"].includes(r.status), noi2 = (L) => L.filter(Boolean).join(" · ");
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "eyebrow", children: noi2([r.exam, testOf(r)]) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { children: co ? noi2([dmy(r.date), r.place]) : want(r, true) || r.place || "" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", children: noi2([co ? r.time : r.city, (r.info || {}).fullName]) })
    ] });
  }
  var LoiNhan = ({ r }) => r.msg ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "er-msg", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: "Trung tâm nhắn:" }),
    " " + r.msg
  ] }) : null;
  var Dong = ({ k, v }) => v ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: k }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: v })
  ] }) : null;

  // man/thi/DangKyThi.tsx
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  var The3 = ({ r }) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", { className: "card pad er-card", href: import_app14.A.url.examReg(r.id), children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TenDangKy, { r }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(NhanTT, { r })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TienTrinh, { r }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(LoiNhan, { r })
  ] });
  var Nhom = ({ ten, L }) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: ten }) }),
    L.map((r) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(The3, { r }, r.id))
  ] }) : null;
  function DangKyThi() {
    (0, import_man13.useDuLieu)();
    (0, import_react11.useEffect)(() => import_app14.A.thi.pull(15e3), []);
    const T2 = import_app14.A.thi, L = import_app14.A.examRegs.all().slice().reverse(), xong = L.filter((r) => ["scored", "cancelled"].includes(r.status)), dang = L.filter((r) => !xong.includes(r)), nhap = T2.draftOf(T2.DK0), ten = "Đăng ký thi " + T2.exams().map((x) => x.exam).join(", "), nut = /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "btn b-r", href: import_app14.A.url.examRegNew(), children: nhap && nhap.F.exam ? X("erGoOn", { ky: nhap.F.exam }) : X("erNew") });
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung14.DauTrang, { cls: "er-hero", ten, phu: X("erSub"), ben: nut }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung14.MoDau, { mood: "hi", ten, phu: X("erSub"), nut }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_html9.Html, { h: import_app14.A.examRegReminder() }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Nhom, { ten: "Đăng ký của bạn", L: dang }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Nhom, { ten: "Đã xong hoặc đã hủy", L: xong }),
      L.length ? null : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ol", { className: "hz-next er-3", children: ["erS1", "erS2", "erS3"].map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { className: "card hz-n", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "er-no", children: i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: X(k) })
      ] }, k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "er-priv", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung14.Icon, { ve: "lock", s: 13 }),
        " " + X(T2.thu() ? "erPrivTry" : T2.mau() ? "erPrivDemo" : "erPriv")
      ] })
    ] });
  }
  var KhongNhan = () => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "card empty les-lock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung14.Be, { mood: "think", s: 88 }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: X("erNoT") }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "muted", children: X("erNoS") }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "btn b-r", href: "#/", children: X("nfUp", { trang: "Trang chủ" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "btn b-o", href: import_app14.A.url.examRegNew(), children: X("erNoGo") })
    ] })
  ] });
  (0, import_man13.dangKy)(
    "examReg",
    () => import_app14.A.examRegFor() ? { title: "Đăng ký thi", edit: () => "#/don-dang-ky-thi", than: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DangKyThi, {}) } : { title: "Đăng ký thi", edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KhongNhan, {}) }
  );

  // man/thi/MotDangKy.tsx
  var import_react12 = __toESM(require_react());
  var import_app15 = __toESM(require_app());
  var import_chung16 = __toESM(require_chung());
  var import_html10 = __toESM(require_html());
  var import_man14 = __toESM(require_man());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime());
  var hoi = (title, tx, ok) => import_app15.A.dialog({ title, html: `<p class="muted">${tx}</p>`, ok, cancel: "Giữ lại", cls: "dlg-sm" });
  function MotDangKy({ id }) {
    (0, import_man14.useDuLieu)();
    const ve3 = () => import_app15.A.rerenderView(), T2 = import_app15.A.thi, r = import_app15.A.examRegs.find(id);
    (0, import_react12.useEffect)(() => T2.pull(15e3), [T2]);
    if (!r)
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_chung16.Be, { mood: "sad", s: 80 }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { children: "Không tìm thấy đăng ký này" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("a", { className: "btn b-r", href: "#/dang-ky-thi", children: "Về danh sách" })
      ] });
    const n = r.date ? T2.days(r.date) : null, mo2 = T2.OPEN.includes(r.status), choChot = r.status === "agree" && !r.ok, dong = ["cancelled", "scored"].includes(r.status), ho = import_app15.A.store.get().profile;
    const nay = !r.srv && !T2.thu() && mo2 ? X("erDLocal") : r.status === "registered" && n != null && n < 0 ? X("erDPast") : T2.qua(r) ? X("erDLate") : r.status === "agree" && r.ok ? X("erDOk") : X(T2.ST[r.status].desc, { sdt: (r.info || {}).phone || "" });
    const loi2 = (z) => {
      if (z.o) T2.keep(z.o);
      import_app15.A.toast(X(z.error === "st" ? "erLateEdit" : z.error === "new" ? "erOkNew" : "erNet"), { type: "warn" });
      ve3();
    };
    const gui2 = (act, p2, nut) => import_app15.A.busyBtn(
      T2.send(act, { id, ...p2 }).then((z) => {
        if (!z.ok || !z.o) return loi2(z);
        T2.keep(z.o);
        ve3();
      }),
      nut
    );
    const tren = (doi, s, at, note) => {
      import_app15.A.examRegs.put({ ...r, ...doi, hist: (r.hist || []).concat({ s, at, note }) });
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
    const xoa = async (nut) => {
      if (!await hoi("Xóa hẳn đăng ký này?", "Mọi thông tin bạn đã gửi trong đăng ký này sẽ bị xóa ở trung tâm và không lấy lại được.", "Xóa hẳn"))
        return;
      const ve0 = () => {
        import_app15.A.examRegs.saveAll(import_app15.A.examRegs.all().filter((x) => x.id !== id));
        if (import_app15.A.loc.hash === import_app15.A.url.examReg(id)) (0, import_man14.di)("#/dang-ky-thi");
        else ve3();
      };
      if (!r.srv) return ve0();
      import_app15.A.busyBtn(
        T2.send("del", { id }).then((z) => z.ok || z.error === "id" ? ve0() : loi2(z)),
        nut
      );
    };
    const theoNgay = () => {
      ho.examDate = r.date;
      import_app15.A.store.save();
      import_app15.A.toast("Lộ trình đã được tính theo ngày thi này");
      ve3();
    };
    const hist = (r.hist || []).slice().reverse();
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TenDangKy, { r }) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(NhanTT, { r })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TienTrinh, { r }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "er-now", children: nay }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(LoiNhan, { r }),
        ["agree", "registered", "scored"].includes(r.status) && (r.date || r.place) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "er-kv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { k: "Ngày thi", v: r.date ? T2.dmy(r.date) + (n >= 0 ? ` · còn ${n} ngày` : "") : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { k: "Giờ, phòng thi", v: r.time }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { k: "Nơi thi", v: r.place }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { k: "Lệ phí thi", v: r.fee }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { k: "Số báo danh", v: r.sbd }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { k: "Điểm thi", v: r.score })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          choChot ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { className: "btn b-r", "data-er": "ok", onClick: (e) => chot(e.currentTarget), children: X("erOkBtn") }) : null,
          mo2 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("a", { className: "btn " + (r.status === "fix" ? "b-r" : "b-o"), href: import_app15.A.url.examRegEdit(r.id), children: choChot ? X("erOkNo") : "Sửa thông tin" }) : null,
          import_app15.A.zaloNum() && !dong ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { className: "btn b-o", "data-er": "zalo", onClick: () => T2.zalo(r), children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_chung16.Icon, { ve: "zalo", s: 18 }),
            " " + X("erZalo")
          ] }) : null,
          r.status === "registered" && r.date && n >= 0 && ho.examDate !== r.date ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { className: "btn b-o", "data-er": "setdate", onClick: theoNgay, children: "Dùng ngày này cho lộ trình" }) : null,
          mo2 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { className: "btn b-link", "data-er": "cancel", onClick: (e) => huy(e.currentTarget), children: "Hủy đăng ký" }) : null,
          dong ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { className: "btn b-o", "data-er": "del", onClick: (e) => xoa(e.currentTarget), children: "Xóa hẳn" }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { style: { fontSize: 18 }, children: "Thông tin bạn đã gửi" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_html10.Html, { h: import_app15.A.regWantRows(r) + import_app15.A.regInfoRows(r.info || {}, r.exam) }) })
      ] }),
      hist.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { style: { fontSize: 18 }, children: "Lịch sử cập nhật" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "hist", children: hist.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { children: [
            T2.ST[h.s] ? T2.ST[h.s].name : h.s,
            h.note ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { className: "muted", children: h.note })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "muted", children: new Date(h.at).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }) })
        ] }, hist.length - i)) })
      ] }) : null
    ] });
  }
  (0, import_man14.dangKy)("examRegDetail", (id = "") => ({
    title: "Đăng ký thi",
    edit: () => "#/ho-so-thi/" + encodeURIComponent(id),
    crumb: ["#/dang-ky-thi", "Đăng ký thi"],
    than: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(MotDangKy, { id })
  }));

  // man/thi/FormThi.tsx
  var import_react13 = __toESM(require_react());
  var import_app16 = __toESM(require_app());
  var import_chung18 = __toESM(require_chung());
  var import_html11 = __toESM(require_html());
  var import_man15 = __toESM(require_man());
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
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
    purpose: import_app16.A.REG_PURPOSES[0]
  });
  var khoaNhap = (cu) => import_app16.A.thi.DK0 + (cu ? "-" + cu.id : "");
  var tuoi = (dob) => (new Date(import_app16.A.thi.today()).getTime() - new Date(dob).getTime()) / NAM;
  var dangGui = () => /^#\/dang-ky-thi\/.*(moi|sua)$/.test(import_app16.A.loc.hash);
  var daCo = (ky, cu) => cu ? void 0 : import_app16.A.examRegs.all().find((r) => r.exam === ky && (import_app16.A.thi.OPEN.includes(r.status) || r.status === "registered" && (!r.date || import_app16.A.thi.days(r.date) >= 0)));
  function hopKyThi(F) {
    const c = import_app16.A.thi.exCfg(F.exam), L = c.levels || [], T2 = c.tests || [], p2 = import_app16.A.store.get().profile, muc = (p2.goals || {})[F.exam] || p2.target;
    if (!L.includes(F.level)) F.level = L.includes(muc) ? muc : "";
    if (!T2.includes(F.test)) F.test = T2[0] || "";
  }
  function formMoi(cu) {
    let F;
    if (cu) {
      const g = JSON.parse(JSON.stringify(cu));
      F = { ...g, any: !!cu.month && !(cu.weeks || []).length, month: cu.month || "none", info: { ...g.info, idNo: "" } };
    } else {
      const p2 = import_app16.A.store.get().profile, L = import_app16.A.thi.exams().map((x) => x.exam), own = [...new Set(import_app16.A.COURSES.filter((c) => c.owned).map((c) => c.exam))].filter((x) => L.includes(x)), mot = L.length === 1 ? L[0] : own.length === 1 ? own[0] : "";
      F = {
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
    if (F.exam) hopKyThi(F);
    return F;
  }
  function moForm(cu) {
    const T2 = import_app16.A.thi, sv = T2.draftOf(khoaNhap(cu)), F = sv ? sv.F : formMoi(cu);
    F.agree = false;
    const cho = sv ? F.month + (F.weeks || []).join() : "";
    if (F.month && F.month !== "none") {
      if (!T2.months().includes(F.month)) {
        F.month = "";
        F.weeks = [];
      } else F.weeks = (F.weeks || []).filter((w) => T2.wOpen(F.month).includes(w));
    }
    if (F.exam) hopKyThi(F);
    const qua = !!sv && cho !== F.month + (F.weeks || []).join();
    return { F, step: sv && !qua ? Math.min(2, sv.step || 0) : 0, loi: {}, khoiPhuc: !!sv, dung: false, xong: false, ban: false, hong: "" };
  }
  function Nhom2({ ten, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "er-q", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h3", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "form", children })
    ] });
  }
  function Hoi({ ten, loi: loi2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "er-q" + (loi2 ? " er-bad" : ""), role: "group", "aria-label": ten, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h3", { children: ten }),
      children,
      loi2 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "er-err", children: loi2 }) : null
    ] });
  }
  var Chon = ({ on, t: t4, s, ...o }) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("button", { type: "button", className: "er-s", "aria-pressed": on, ...o, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: t4 }),
    s ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: s }) : null
  ] });
  var TuyY = () => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { className: "muted", children: "(không bắt buộc)" })
  ] });
  function FormThi({ cu }) {
    var _a;
    const ve3 = (0, import_man15.useDuLieu)(), T2 = import_app16.A.thi, ref = (0, import_react13.useRef)(null), M = (_a = ref.current) != null ? _a : ref.current = moForm(cu), hen2 = (0, import_react13.useRef)(0);
    const { F, step, loi: loi2 } = M, I = F.info, KHOA4 = khoaNhap(cu), hoChieu = I.idType === "Hộ chiếu", coSo2 = !!cu && !!cu.info.idNo && I.idType === cu.info.idType, thang = F.month && F.month !== "none" ? F.month : "";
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
      lam();
      luuNhap();
      ve3();
    };
    const go = (o, k, v) => doi(() => {
      o[k] = v;
      delete M.loi[k];
      if (k === "idType") M.loi = {};
    });
    const oNhap = (k, ruot, phu, tuyY) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "field" + (loi2[k] ? " er-bad" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("label", { htmlFor: "er-" + k, children: [
        T2.nhan(k),
        tuyY ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(TuyY, {}) : null
      ] }),
      ruot("er-" + k, loi2[k] ? { "aria-invalid": true, "aria-describedby": "er-e-" + k } : {}),
      loi2[k] ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { className: "er-err", id: "er-e-" + k, children: loi2[k] }) : phu ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { className: "muted", "data-hint": k, children: phu }) : null
    ] }, k);
    const danhDau = (o, k) => o === F ? { "data-f": k } : { "data-i": k };
    const gt = (o, k) => String(o[k] || "");
    const chu6 = (o, k, thuoc2, phu, tuyY) => oNhap(
      k,
      (id, mo2) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("input", { id, ...danhDau(o, k), value: gt(o, k), onChange: (e) => go(o, k, e.target.value), ...thuoc2, ...mo2 }),
      phu,
      tuyY
    );
    const chonMot = (o, k, L) => oNhap(k, (id, mo2) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("select", { id, ...danhDau(o, k), value: gt(o, k), onChange: (e) => go(o, k, e.target.value), ...mo2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "", children: "Chọn…" }),
      L.map((x) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { children: x }, x))
    ] }));
    const goiY = (id, L) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("datalist", { id, children: (L || []).map((x) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: x }, x)) });
    const doiKy = (ky) => doi(() => {
      if (F.exam !== ky) {
        F.exam = ky;
        F.level = "";
        F.test = "";
        hopKyThi(F);
      }
      M.loi = {};
    });
    const doiThang = (m) => doi(() => {
      if (F.month !== m) {
        F.month = m;
        F.weeks = [];
        F.any = false;
      }
      delete loi2.month;
      delete loi2.weeks;
    });
    const doiTuan = (w) => doi(() => {
      if (w === "any") {
        F.any = !F.any;
        F.weeks = [];
      } else {
        F.any = false;
        F.weeks = F.weeks.includes(w) ? F.weeks.filter((x) => x !== w) : F.weeks.concat(w).sort();
      }
      delete loi2.weeks;
    });
    const buocThoiGian = () => {
      const c = T2.exCfg(F.exam);
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Hoi, { ten: X("erQExam"), loi: loi2.exam, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "er-pick2", children: T2.exams().map((e) => {
          const t4 = daCo(e.exam, cu);
          return t4 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("a", { className: "card pad er-opt", href: import_app16.A.url.examReg(t4.id), children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: e.exam }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "muted", children: X("erTaken") })
          ] }, e.exam) : /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
            "button",
            {
              type: "button",
              className: "card pad er-opt",
              "data-ex": e.exam,
              "aria-pressed": F.exam === e.exam,
              hidden: !!cu && cu.exam !== e.exam,
              onClick: () => doiKy(e.exam),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: e.exam }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "muted", children: e.desc || "" })
              ]
            },
            e.exam
          );
        }) }) }),
        F.exam ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Hoi, { ten: X("erQMonth"), loi: loi2.month, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "er-sess", children: [
            T2.months().map((x) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chon, { "data-mo": x, on: F.month === x, t: T2.mText(x), onClick: () => doiThang(x) }, x)),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chon, { "data-mo": "none", on: F.month === "none", t: X("erMonthNo"), onClick: () => doiThang("none") })
          ] }) }),
          thang ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Hoi, { ten: X("erQWeek", { thang: import_app16.A.lowF(T2.mText(thang)) }), loi: loi2.weeks, children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "er-sess", children: [
              T2.wOpen(thang).map((w) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chon, { "data-we": w, on: !F.any && F.weeks.includes(w), t: "Tuần " + w, s: T2.wText(thang, w), onClick: () => doiTuan(w) }, w)),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chon, { "data-we": "any", on: F.any, t: X("erWeekAny"), onClick: () => doiTuan("any") })
            ] }),
            (F.any || F.weeks.length) && T2.soon({ exam: F.exam, month: thang, weeks: F.any ? [] : F.weeks }) ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "er-soon", children: X("erSoon", { ky: F.exam }) }) : null
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "form", children: [
            chonMot(F, "level", c.levels || []),
            (c.tests || []).length ? chonMot(F, "test", c.tests) : null,
            chu6(F, "city", { list: "er-cities", maxLength: 80, autoComplete: "off", placeholder: "Ví dụ: TP.HCM" }),
            chu6(F, "need", { type: "date", min: T2.today() }, X("erNeedS"), true)
          ] }),
          goiY("er-cities", T2.cfg().cities),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("label", { htmlFor: "er-note", children: [
              T2.nhan("note"),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(TuyY, {})
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "textarea",
              {
                id: "er-note",
                "data-f": "note",
                rows: 2,
                maxLength: 400,
                placeholder: X("erNotePh"),
                value: F.note || "",
                onChange: (e) => go(F, "note", e.target.value)
              }
            )
          ] })
        ] }) : null
      ] });
    };
    const vstep = F.exam === "VSTEP";
    const buocCaNhan = () => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      T2.mau() ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Nhom2, { ten: X("erG1"), children: [
        chu6(
          I,
          "fullName",
          { autoComplete: "name", maxLength: 60 },
          F.exam === "APTIS" ? X("erLatin", { ten: T2.latin(I.fullName) || "NGUYEN VAN A" }) : ""
        ),
        chu6(I, "dob", { type: "date", autoComplete: "bday", max: T2.today() }),
        chonMot(I, "gender", ["Nam", "Nữ"]),
        vstep ? chu6(I, "birthPlace", { maxLength: 60, placeholder: "Ví dụ: Đồng Nai" }) : null,
        vstep ? chu6(I, "ethnic", { maxLength: 30, placeholder: "Ví dụ: Kinh" }) : null,
        chu6(I, "nationality", { maxLength: 40 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Nhom2, { ten: X("erG2"), children: [
        chonMot(I, "idType", ["CCCD", "Hộ chiếu"]),
        chu6(
          I,
          "idNo",
          { inputMode: hoChieu ? "text" : "numeric", maxLength: 14, autoComplete: "off", placeholder: coSo2 ? T2.mask(cu.info.idNo) : void 0 },
          coSo2 ? X("erIdKeep") : hoChieu ? "" : X("erId12")
        ),
        chu6(I, "idIssue", { type: "date", max: T2.today() }),
        chu6(I, "idPlace", { list: "er-places", maxLength: 80, autoComplete: "off", placeholder: "Ví dụ: Bộ Công an" }),
        chu6(I, "idExpiry", { type: "date" }, hoChieu ? "" : X("erExpS"), !hoChieu),
        goiY("er-places", T2.cfg().idPlaces)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Nhom2, { ten: X("erG3"), children: [
        chu6(I, "phone", { type: "tel", inputMode: "tel", maxLength: 14, autoComplete: "tel" }, X("erPhoneS")),
        chu6(I, "email", { type: "email", autoComplete: "email", maxLength: 80 }),
        chu6(I, "address", { maxLength: 160, autoComplete: "street-address" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Nhom2, { ten: X("erG4"), children: [
        chu6(I, "org", { maxLength: 100 }),
        chu6(I, "studentId", { maxLength: 30, autoComplete: "off" }, "", true),
        chonMot(I, "purpose", import_app16.A.REG_PURPOSES),
        chu6(I, "specialNote", { maxLength: 200, placeholder: X("erSpecPh") }, "", true)
      ] })
    ] });
    const nay = () => {
      const { any, agree, ...r } = F;
      return { ...r, month: thang, weeks: any ? [] : F.weeks, info: { ...I, ...coSo2 && !I.idNo ? { idNo: cu.info.idNo } : {} } };
    };
    const buocXem = () => {
      var _a2;
      const r = nay(), tx = import_app16.A.MENTOR_ROOM ? (_a2 = import_app16.A.mq) == null ? void 0 : _a2.tx : void 0, link = tx ? { u: tx("cPolicyUrl"), t: tx("cPolicy") } : { u: "https://thetutors.edu.vn/chinh-sach-bao-mat/", t: "Xem chính sách" };
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_html11.Html, { h: import_app16.A.regWantRows(r) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_html11.Html, { h: import_app16.A.regInfoRows(r.info, r.exam) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("label", { className: "er-chk" + (loi2.agree ? " er-bad" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("input", { type: "checkbox", "data-f": "agree", checked: !!F.agree, onChange: (e) => go(F, "agree", e.target.checked) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { children: [
            X("erAgree") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { href: link.u, target: "_blank", rel: "noopener", children: link.t })
          ] })
        ] }),
        loi2.agree ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "er-err", children: loi2.agree }) : null,
        I.dob && tuoi(I.dob) < 16 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "er-soon", children: X("erTeen") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "er-priv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_chung18.Icon, { ve: "info", s: 14 }),
          " " + X(T2.thu() ? "erPrivTry" : T2.mau() ? "erPrivDemo" : "erFree")
        ] }),
        M.hong ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "exp-note warn", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_chung18.Icon, { ve: "info", s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { children: X(M.hong) }),
          import_app16.A.zaloNum() && M.hong !== "erLateEdit" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-er": "zalo", onClick: () => T2.zalo(nay()), children: X("erZalo") }) : null
        ] }) : null
      ] });
    };
    const kiem = () => {
      const E = {}, can = (o, L) => L.forEach((k) => !gt(o, k).trim() && (E[k] = X("erNeedF"))), homNay = T2.today();
      if (step === 0) {
        if (!F.exam) return { exam: X("erNeedExam") };
        if (!F.month) E.month = X("erNeedMonth");
        else if (thang && !F.any && !F.weeks.length) E.weeks = X("erNeedWeek");
        can(F, ["level", "city", ...(T2.exCfg(F.exam).tests || []).length ? ["test"] : []]);
        if (F.need && F.need < homNay) E.need = X("erBadDate");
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
        if (I.idExpiry && I.idExpiry < (thang ? T2.wDay(thang, F.any ? 4 : Math.max(...F.weeks)) : homNay)) E.idExpiry = X("erExpBad");
      }
      if (step === 2 && !F.agree) E.agree = X("erAgreeNo");
      return E;
    };
    const guiXong = (r, bao2) => {
      boNhap();
      M.xong = true;
      import_app16.A.toast(X(bao2), "ok");
      if (dangGui()) (0, import_man15.di)(import_app16.A.url.examReg(r.id));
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
        const doiY = !!cu && T2.want(cu) + cu.city + cu.note !== T2.want(r) + r.city + r.note, status = !cu || cu.status === "fix" || cu.status === "agree" && doiY ? "received" : cu.status;
        const o = {
          ...cu || { at: luc, msg: "", place: "", date: "", time: "", fee: "", sbd: "", score: "" },
          ...r,
          status,
          upd: luc,
          hist: (cu && cu.hist || []).concat({ s: status, at: luc, note: cu ? "Học viên sửa thông tin" : "Học viên gửi thông tin" })
        };
        if (status === "received") o.ok = 0;
        if (!o.info.idNo && cu) o.info.idNo = cu.info.idNo;
        if (import_app16.A.examRegs.put(o)) guiXong(o, cu ? "erEdited" : "erSavedDemo");
        return;
      }
      M.ban = true;
      M.hong = "";
      clearTimeout(hen2.current);
      ghi2();
      const { exam, test, level, month, weeks, city, need, note, info } = r;
      import_app16.A.busyBtn(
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
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "card pad stack er-wiz", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DayBuoc, { cls: "er-wsteps", L: BUOC, cur: step, tabIndex: -1, "aria-label": `Bước ${step + 1}/3: ${BUOC[step]}` }),
      M.khoiPhuc ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "er-restore", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_chung18.Icon, { ve: "check", s: 14 }),
          " " + X("erDraft")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "btn b-link", "data-er-reset": "", onClick: lamLai, children: cu ? "Bỏ thay đổi" : "Điền lại từ đầu" })
      ] }) : null,
      step ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "muted er-tip", children: X(step === 1 ? "erTip2" : "erTip3") }) : null,
      [buocThoiGian, buocCaNhan, buocXem][step](),
      step === 0 && !F.exam ? null : /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "row er-nav", children: [
        step ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "btn b-o", "data-nav": "-1", onClick: lui, children: "Quay lại" }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "btn b-r", "data-nav": "1", onClick: (e) => tiep(e.currentTarget), children: step === 2 ? X(cu ? "erSendEdit" : "erSend") : "Tiếp tục" })
      ] })
    ] });
  }
  (0, import_man15.dangKy)("examRegNew", (id) => {
    const cu = id ? import_app16.A.examRegs.find(id) || null : null;
    if (id && (!cu || !import_app16.A.thi.OPEN.includes(cu.status))) return () => import_app16.A.views.examRegDetail(id);
    return {
      title: cu ? "Sửa đăng ký thi" : "Đăng ký thi",
      edit: () => document.querySelector(".er-wsteps li:nth-child(2).cur") ? "#/chu-giao-dien/reg-purposes" : "#/don-dang-ky-thi",
      crumb: [import_app16.A.url.examRegs(), "Đăng ký thi"],
      than: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(FormThi, { cu })
    };
  });

  // man/luyen-tap/LuyenTap.tsx
  var import_react14 = __toESM(require_react());
  var import_app18 = __toESM(require_app());
  var import_chung21 = __toESM(require_chung());
  var import_html13 = __toESM(require_html());
  var import_man16 = __toESM(require_man());

  // man/luyen-tap/the-de.tsx
  var import_app17 = __toESM(require_app());
  var import_chung20 = __toESM(require_chung());
  var import_html12 = __toESM(require_html());
  var import_jsx_runtime17 = __toESM(require_jsx_runtime());
  function TheDe({
    id,
    ky,
    khoa,
    cls,
    tour,
    hinh,
    loai,
    dang,
    tt,
    ten,
    ta,
    so: so2,
    xem,
    chan
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
      "article",
      {
        className: ["test-card", cls, khoa && "g-locked"].filter(Boolean).join(" "),
        "data-tour-at": tour,
        ...khoa ? { "data-testbuy": ky, role: "button", tabIndex: 0 } : {},
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tc-top", children: [
            hinh,
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tc-kind", children: loai }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_html12.Html, { h: import_app17.A.nguonDe ? import_app17.A.nguonDe(id) : "" }),
            tt ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tc-st " + (dang ? "on" : "ok"), children: tt }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { title: ten, children: ten }),
          ta ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { title: ta, children: ta }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tc-facts", children: [
            so2.filter(Boolean).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: x }, i)),
            xem ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "tc-see", href: xem, children: import_app17.A.uiTx("tcView") }) : null
          ] }),
          khoa ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_html12.Html, { h: import_app17.A.guestLockLine(0, ky) }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "tc-acts", children: chan })
        ]
      }
    );
  }
  function NhomDe({
    loai,
    ky,
    ten,
    phu,
    ds,
    hien,
    the,
    them
  }) {
    const g = import_app17.A.guestTrim(ds, (x) => import_app17.A.guestCan(loai, x.id) || import_app17.A.testDone(loai, x.id)), khach = g.show !== ds, L = khach || hien == null ? g.show : ds.slice(0, hien);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "stack", style: { "--n": Math.max(1, Math.min(ds.length, 3)) }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "sec-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: phu && ds.length === 1 ? phu.replace(/ · $/, "") : phu + ds.length + " đề" })
      ] }),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "grid g-auto", children: L.map(the) }) : null,
      khach ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_html12.Html, { h: import_app17.A.guestMore(g.more, "", "", ky, !L.length) }) : null,
      khach ? null : them
    ] });
  }
  var ChonKyThi = ({
    ds,
    ky,
    de,
    yen,
    chon
  }) => ds.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "filters", role: "group", "aria-label": "Chọn kỳ thi", "data-nosnap": yen ? "" : void 0, children: ds.map((e) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { "data-ex": e, "aria-pressed": ky === e, onClick: (x) => chon(e, x.currentTarget), children: [
    e + " ",
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: de.filter((t4) => import_app17.A.examOf(t4) === e).length })
  ] }, e)) }) : null;
  function NutSoSai({ loai, ky, tour }) {
    if (!import_app17.A.wbook || import_app17.A.auth && import_app17.A.auth.guest) return null;
    import_app17.A.wbook.exam(loai, ky);
    const n = import_app17.A.wbook.count(loai, "", ky);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { className: "btn btn-sm b-o ws-link", "data-tour-at": tour, href: loai === "p" ? import_app17.A.url.practiceWrong() : import_app17.A.url.mockWrong(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_chung20.Icon, { ve: "redo", s: 15 }),
      " " + import_app17.A.uiTx(loai === "p" ? "wbBtnP" : "wbBtnM"),
      n ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("i", { children: n })
      ] }) : null
    ] });
  }
  var diemCao = (id, thi) => import_app17.A.store.get().tests.filter((x) => x.id === id && x.score10 != null && (!thi || x.skill === "mock")).reduce((m, x) => Math.max(m, x.score10), -1);

  // man/luyen-tap/LuyenTap.tsx
  var import_jsx_runtime18 = __toESM(require_jsx_runtime());
  var t = import_app18.A.uiTx;
  var BG = "itts-timer-per";
  var docGio = () => {
    try {
      return JSON.parse(localStorage.getItem(BG) || "{}");
    } catch (e) {
      return {};
    }
  };
  var giuLoc = null;
  var dau = (s) => s.split("**").map((x, i) => i % 2 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: x }, i) : x);
  function LuyenTap({ dauTien }) {
    (0, import_man16.useDuLieu)();
    const giu = (0, import_man16.useGiuCho)(), [loc0, datLoc] = (0, import_react14.useState)(dauTien.loc), [ky0, datKy] = (0, import_react14.useState)(dauTien.ky), [mo2, datMo] = (0, import_react14.useState)([]), [gio, datGio] = (0, import_react14.useState)(docGio);
    const KY = import_app18.A.testExams(import_app18.A.PRACTICE), ky = KY.includes(ky0) ? ky0 : KY[0] || "VSTEP", trong = import_app18.A.PRACTICE.filter((x) => import_app18.A.examOf(x) === ky), khach = !!(import_app18.A.auth && import_app18.A.auth.guest);
    const tren = ky === "VSTEP", baiGiao = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_html13.Html, { h: import_app18.A.mhwCard() }), chonKy = KY.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "pr-ex", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      ChonKyThi,
      {
        ds: KY,
        ky,
        de: import_app18.A.PRACTICE,
        yen: true,
        chon: (e, nut2) => giu(nut2, () => {
          import_app18.A.pickExam(e);
          datKy(e);
          if (!import_app18.A.PRACTICE.some((x) => import_app18.A.examOf(x) === e && x.skill === loc0)) datLoc("all");
        })
      }
    ) }) : null;
    if (!trong.length)
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung21.DauTrang, { dau: null, ten: `Luyện tập ${ky}` }),
        chonKy,
        tren ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_html13.Html, { h: import_app18.A.practiceTop(ky) }) : baiGiao,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_html13.Html, { h: import_app18.A.testEmpty(ky, "luyện tập") })
      ] });
    const chiTongHop = trong.every((x) => x.skill === "mixed"), KN = (ky === "APTIS" ? ["core"] : []).concat(Object.keys(import_app18.A.skillMeta), "mixed").filter((k) => trong.some((x) => x.skill === k)), loc = loc0 !== "all" && !KN.includes(loc0) ? "all" : loc0;
    const batGio = (x) => gio[x.id] === 1, nhap = (x) => x.skill === "mixed" || batGio(x) ? null : import_app18.A.practiceDraft(x), dang = (x) => x.skill === "mixed" ? import_app18.A.mixState(x).on : !!nhap(x);
    const ds = trong.filter((x) => loc === "all" || x.skill === loc).sort((a, b) => (dang(a) ? 0 : 1) - (dang(b) ? 0 : 1)), G = import_app18.A.testGroups(ds, ky);
    const vao = (x) => {
      if (x.skill === "mixed") giuLoc = { loc, ky };
      import_app18.A.loc.hash = import_app18.A.url.exam(x.id, !batGio(x));
    };
    const the = (x) => {
      const m = import_app18.A.skMeta(x.skill), b = diemCao(x.id), khoa = !import_app18.A.guestCan("p", x.id) && !import_app18.A.testDone("p", x.id), mx = x.skill === "mixed" ? import_app18.A.mixState(x) : null, n = khoa ? null : nhap(x), on = !!(mx ? mx.on : n), xong = !!(mx && mx.tot && mx.n >= mx.tot);
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
        TheDe,
        {
          id: x.id,
          ky,
          khoa,
          hinh: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung21.Icon, { ve: m.icon, s: 18 }) }),
          loai: mx ? import_app18.A.testKinds([...new Set(x.blocks.map((y) => y.skill))]) : m.name,
          dang: on,
          tt: on ? n && !n.tot ? t("tcGoing") : t("mixGoing", n ? { n: n.n, tong: n.tot } : { n: mx.n, tong: mx.tot }) : import_app18.A.testBest(b) || (xong ? t("mixSelf") : ""),
          ten: x.title,
          ta: x.desc,
          so: [
            t(mx ? "tcAbout" : "tcMins", { phut: x.mins }),
            mx && t("mixParts", { n: mx.tot }),
            on && b >= 0 ? import_app18.A.testBest(b) : import_app18.A.diff(x.level).name
          ],
          xem: !mx && !khoa && import_app18.A.lastResult(x.id) ? import_app18.A.url.result(x.id) : void 0,
          chan: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { className: "btn btn-sm " + (on ? "b-r" : "b-o"), "data-start": x.id, onClick: () => vao(x), children: t(on ? "mixGo" : xong ? "tcSee" : b >= 0 ? "tcAgain" : "tcStart") }),
            mx || khach ? null : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("label", { className: "tc-timer", "data-tour-at": "timer", title: `Tích để tính giờ ${x.mins} phút, nộp bài mới xem đáp án`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "input",
                {
                  type: "checkbox",
                  "data-timer": x.id,
                  checked: batGio(x),
                  onChange: (e) => {
                    const M = docGio();
                    if (e.target.checked) M[x.id] = 1;
                    else delete M[x.id];
                    localStorage.setItem(BG, JSON.stringify(M));
                    datGio(M);
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "Bấm giờ" })
            ] })
          ] })
        },
        x.id
      );
    };
    const it = matchMedia("(max-width: 700px)").matches ? 3 : 6;
    const nhom2 = (g) => {
      const dai = loc === "all" && g.list.length > it + 1, het = mo2.includes(g.id);
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
        NhomDe,
        {
          loai: "p",
          ky,
          ten: g.title,
          phu: g.sub,
          ds: g.list,
          hien: dai && !het ? it : void 0,
          the,
          them: dai ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              className: "btn b-o btn-sm",
              "data-allg": g.id,
              style: { alignSelf: "center" },
              onClick: (e) => giu(e.currentTarget, () => datMo(het ? mo2.filter((x) => x !== g.id) : mo2.concat(g.id))),
              children: het ? t("practiceLess") || "Thu gọn" : (t("practiceMore") || "Xem đủ {n} đề").replace("{n}", String(g.list.length))
            }
          ) : null
        },
        g.id
      );
    };
    const lam = G.flatMap((g) => g.list).filter((x) => import_app18.A.guestCan("p", x.id)), moi = lam.find(dang) || lam.find((x) => !import_app18.A.testDone("p", x.id)) || lam[0];
    const nut = (k, ten) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
      "button",
      {
        "data-filter": k,
        "data-tour-at": k === "mixed" ? "mix" : void 0,
        "aria-pressed": loc === k,
        onClick: (e) => giu(e.currentTarget, () => datLoc(k)),
        children: [
          k !== "all" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung21.Icon, { ve: import_app18.A.skMeta(k).icon, s: 15 }) : null,
          ten + " ",
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { children: trong.filter((x) => k === "all" || x.skill === k).length })
        ]
      },
      k
    );
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
      chonKy,
      tren ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_html13.Html, { h: import_app18.A.practiceTop(ky) }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        baiGiao,
        moi ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          import_chung21.MoDau,
          {
            mood: "hi",
            tren: t(dang(moi) ? "hzTestGo" : "hzTestK"),
            ten: moi.title,
            phu: [import_app18.A.skMeta(moi.skill).name, t(moi.skill === "mixed" ? "tcAbout" : "tcMins", { phut: moi.mins })].join(" · "),
            nut: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("button", { className: "btn b-r", "data-start": moi.id, onClick: () => vao(moi), children: [
              t(dang(moi) ? "mixGo" : "hzStart") + " ",
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung21.Icon, { ve: "next", s: 18 })
            ] })
          }
        ) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_html13.Html, { h: import_app18.A.testNote(ky) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "pr-filters", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "row c-tabs", id: "pr-filter", "data-nosnap": "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "filters pr-sk", role: "group", "aria-label": "Lọc theo kỹ năng", children: chiTongHop ? null : [nut("all", "Tất cả"), ...KN.map((k) => nut(k, import_app18.A.skMeta(k).name))] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(NutSoSai, { loai: "p", ky })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "muted pr-how", children: chiTongHop ? t("mixLead" + (import_app18.A.MOCKS.some((x) => import_app18.A.examOf(x) === ky) ? "" : "NoMock")) : loc === "mixed" ? t("mixLead") : dau(t("prNote")) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "grp-flow" + (G.every((g) => g.list.length < 2) ? " g1" : ""), children: G.map(nhom2) }),
      ds.length ? null : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung21.Be, { mood: "think", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { children: `Chưa có đề ${ky} cho kỹ năng này.` })
      ] })
    ] });
  }
  (0, import_man16.dangKy)("practice", () => {
    const d = giuLoc || { loc: "all", ky: import_app18.A.pickExam() };
    giuLoc = null;
    return { title: "Luyện tập", edit: () => "#/soan/luyen-tap", than: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(LuyenTap, { dauTien: d }) };
  });

  // man/luyen-tap/MotDe.tsx
  var import_react17 = __toESM(require_react());
  var import_app26 = __toESM(require_app());
  var import_chung25 = __toESM(require_chung());
  var import_html17 = __toESM(require_html());

  // man/nen/lam-bai.tsx
  var import_app20 = __toESM(require_app());
  var import_chung22 = __toESM(require_chung());
  var import_html14 = __toESM(require_html());
  var import_man18 = __toESM(require_man());

  // man/nen/may.tsx
  var import_react15 = __toESM(require_react());
  var import_react_dom = __toESM(require_react_dom());
  var import_app19 = __toESM(require_app());
  var import_man17 = __toESM(require_man());
  var import_jsx_runtime19 = __toESM(require_jsx_runtime());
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
    goChu(o) {
      void o;
    }
  };
  function useMay(M) {
    const goc = (0, import_react15.useRef)(null), ve3 = (0, import_man17.useDuLieu)();
    (0, import_react15.useLayoutEffect)(() => {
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
      }
    };
  }
  function useNhip(M, k = "giay") {
    const f = (0, import_react15.useReducer)((n) => n + 1, 0)[1];
    (0, import_react15.useLayoutEffect)(() => M.nghe(k, f), [M, k, f]);
  }
  function DongHo({ M, id, con, thap, cls }) {
    useNhip(M);
    const n = con();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: [cls, thap && thap(n) ? "low" : ""].filter(Boolean).join(" ") || void 0, id, children: import_app19.A.fmt(n) });
  }
  function KhungCau({ h, lan, ...x }) {
    const ruot = (0, import_react15.useMemo)(() => ({ __html: h }), [h]);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { ...x, dangerouslySetInnerHTML: ruot }, lan);
  }

  // man/nen/lam-bai.tsx
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  var theCau = (i, list) => ({ "data-rlq": i, "data-rlp": list ? list.join(",") : void 0, tabIndex: -1 });
  var khungDoc = (K) => ({ "data-rlwrap": K, "data-rlt": import_app20.A.rl.dang(K) });
  var cot = (px) => ({ gridTemplateColumns: `minmax(0,${px}px)`, justifyContent: "center" });
  var NutDanhDau = ({ ma: ma2, bat, bam }) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "rp-btn rl-flag", "data-flag": ma2, "aria-pressed": bat, title: "Đánh dấu để xem lại trước khi nộp", onClick: bam, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: "mark", s: 14 }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: bat ? "Đã đánh dấu" : "Đánh dấu" })
  ] });
  function PhuongAn({
    opts,
    chon,
    dung,
    cls,
    khoa,
    bam
  }) {
    const cham = dung != null;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "opts" + (cls ? " " + cls : ""), children: opts.map((o, k) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      "button",
      {
        className: "opt " + (cham ? k === dung ? "good" : chon === k ? "bad" : "" : chon === k ? "sel" : ""),
        ...khoa(k),
        disabled: cham,
        onClick: () => bam(k),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "key", children: "ABCD"[k] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: o })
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
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "audio", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { className: "play" + (dang ? " on" : ""), "data-play": ma2, disabled: khoa, "aria-label": nhan, onClick: bam, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: hinh || (dang ? "stop" : "play") }) }),
      ben,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "meta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: ten }),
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
    (0, import_man18.useChan)(chan || null);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("header", { className: "exam-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "row", style: { gap: 12 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { className: "ib", href: ve3, "aria-label": nhan, "data-guard": chan, "data-guard-title": chan && chanTen, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "eyebrow", children: tren }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: ten })
        ] })
      ] }),
      children,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_html14.Html, { h: import_app20.A.reportBtn(baoLoi2, "bar") })
    ] });
  }
  function GioLam({ M, con, thap }) {
    useNhip(M);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "timer" + (con() <= thap ? " low" : ""), role: "timer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: "clock", s: 20 }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { id: "tleft", children: import_app20.A.fmt(con()) })
    ] });
  }
  function BuocThi({ ten, nay }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "mk-steps", children: ten.map((t4, i) => [
      i ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("i", { className: "mk-sep" }, "s" + i) : null,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "mk-step" + (i === nay ? " on" : i < nay ? " done" : ""), children: [
        i < nay ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: "check", s: 13 }) : null,
        (i < nay ? "" : i + 1) + " " + t4
      ] }, i)
    ]) });
  }
  var XemThem = ({ ten, mo: mo2, children }) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("details", { className: "mk-tr", open: mo2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("summary", { children: ten }),
    children
  ] });
  var CauMau = ({ chu: chu6 }) => chu6 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(XemThem, { ten: "Xem câu trả lời mẫu", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "transcript", children: chu6 }) }) : null;
  var BaiMau = ({ ten = "Bài mẫu / dàn ý", chu: chu6, children }) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "card pad stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { style: { whiteSpace: "pre-line", fontSize: 15, lineHeight: 1.7 }, children: chu6 }),
    children
  ] });
  function DeNoi({ s, moRong }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "q-stage", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "ask", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "bub", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: "chat" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "who", children: s.mind ? "Chủ đề" : s.options ? "Tình huống" : "Giám khảo hỏi" }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "say", children: `“${s.q}”` }),
      s.options ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "options3", children: s.options.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: i + 1 + "." }),
          " " + o
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "muted", style: { fontSize: 14 }, children: "Bạn chọn giải pháp tốt nhất, giải thích lý do chọn và lý do không chọn hai giải pháp còn lại." })
      ] }) : null,
      s.mind ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "mind", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "mind-h", children: "Gợi ý triển khai" }),
        s.mind.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "n", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: i + 1 }),
          x
        ] }, i))
      ] }) : null,
      s.mind && s.follow && moRong ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "mk-follow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: "Câu hỏi mở rộng (giám khảo có thể hỏi thêm)" }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("ul", { children: s.follow.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("li", { children: f }, i)) })
      ] }) : null
    ] }) });
  }
  function ThanhNoi({ M, sp, chuanBi, lim }) {
    useNhip(M, "go");
    const x = sp(), cb = chuanBi(), ph = x ? x.phase : cb ? "prep" : "ready", giay = () => {
      const y = sp();
      return y ? y.time : chuanBi() || lim;
    };
    const nut = ph === "prep" ? x ? "Bỏ qua chuẩn bị" : "Bắt đầu chuẩn bị" : ph === "speak" ? "Dừng" : ph === "end" ? "Nói lại" : "Bắt đầu nói";
    const nhac = ph === "prep" && x ? "Đang chuẩn bị, ghi nhanh ý chính…" : ph === "speak" ? "Đang tính giờ nói…" : ph === "end" ? x.cut ? "Đã dừng. Bạn bấm Tiếp để sang câu sau." : "Hết giờ rồi! Bạn bấm Tiếp để sang câu sau." : "Bấm để bắt đầu.";
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "rec", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { className: "btn btn-sm " + (ph === "speak" ? "b-dark" : "b-r"), "data-act": "spk", onClick: M.noi, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung22.Icon, { ve: "mic" }),
        " " + nut
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "hint", children: nhac }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DongHo, { M, id: "sclock", cls: "clock", con: giay, thap: (n) => !!sp() && n <= 5 })
    ] });
  }

  // man/luyen-tap/MotDe.tsx
  var import_man20 = __toESM(require_man());

  // man/luyen-tap/CauDe.tsx
  var import_app21 = __toESM(require_app());
  var import_html15 = __toESM(require_html());
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  function NutKiemTra({ M, q, i }) {
    useNhip(M, "go");
    const co = M.daLam(q, i);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { className: "btn btn-sm " + (co ? "b-g" : "b-x"), "data-pchk": i, disabled: !co, onClick: () => M.kiemTra(i), children: "Kiểm tra" });
  }
  function CauDe({ M, q, i }) {
    const { T: T2, pm, done } = M, x = import_app21.A.qIsT(q), v = M.picks[i], c = M.hienKq(i), doan = (T2.passage || {}).text, hl = (pm || done) && T2.passage ? M.doanCua(q) : null, ev = c && !x ? import_app21.A.qEvidence(T2, q) : null, noi2 = `${T2.title} · Câu ${i + 1}`;
    if (done && M.chiSai && M.laDung(q, i)) return null;
    const hoi2 = {
      where: "Luyện tập · " + noi2,
      part: T2.skill === "listening" ? "listen" : T2.skill,
      q: q.p || "",
      ...x ? { mine: c ? import_app21.A.qt.userText(q, v || import_app21.A.qt.fresh(q)) : "", opts: q.opts, key: import_app21.A.qt.answerText(q) } : { mine: import_app21.A.optTxt(q.opts, v), right: c ? import_app21.A.optTxt(q.opts, q.a) : "", opts: q.opts, key: import_app21.A.optTxt(q.opts, q.a) }
    };
    const duong = T2.mixOf ? [import_app21.A.PRACTICE.indexOf(T2.mixOf), "blocks", T2.bi] : [import_app21.A.PRACTICE.indexOf(T2)];
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("article", { className: "card eq" + import_app21.A.rl.cur(M.K, i), ...theCau(i, hl), children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "eq-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h4", { children: `${i + 1}. ${q.p || ""}` }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "rl-acts", children: [
          x ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "tag t-gray", children: import_app21.A.qt.name(q.kind) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h: import_app21.A.rl.chip(hl, doan) }),
          done ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(NutDanhDau, { ma: i, bat: !!M.fl[i], bam: () => M.danhDau(i) }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h: import_app21.A.askCtx(hoi2, "sm") + import_app21.A.reportBtn({ where: noi2, key: "PRACTICE", path: duong.concat("qs", i) }, "sm") })
        ] })
      ] }),
      q.audio ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Nghe, { M, q, i, c, ev, x }) : null,
      x && q.s && !import_app21.A.qt.ownsS(q.kind) ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "sent", children: q.s }) : null,
      x && q.ctx ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "sent ctx", children: q.ctx }) : null,
      !x && q.pic && import_app21.A.art[q.pic] ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "pic", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h: import_app21.A.art[q.pic]() }) }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h: import_app21.A.rl.doan(hl, doan) }),
      x ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(KhungCau, { "data-pq": i, lan: M.lan, h: import_app21.A.qt.body(q, v || import_app21.A.qt.fresh(q), { checked: c, qi: "" }) }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(PhuongAn, { opts: q.opts, chon: v, dung: c ? q.a : void 0, khoa: (k) => ({ "data-q": `${i}:${k}` }), bam: (k) => M.chon(i, k) }),
      c ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(GiaiThich, { M, q, i, trongBai: !!T2.passage && !!ev }) : pm ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(NutKiemTra, { M, q, i }) : null
    ] });
  }
  function Nghe({ M, q, i, c, ev, x }) {
    const g = M.chungNghe(q), dang = M.dangNghe === i, loi2 = c && M.hienLoi(q) ? import_app21.A.qt.scriptOf(q) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        ONghe,
        {
          ma: i,
          dang,
          nhan: `Nghe đoạn ${i + 1}`,
          ten: g.length > 1 ? import_app21.A.uiTx("auShared", { tu: g[0] + 1, den: g[g.length - 1] + 1 }) : `Đoạn ${i + 1}`,
          ben: import_app21.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h: import_app21.A.tts.speedBtn() }) : null,
          bam: () => M.phat(i),
          children: `Bấm để nghe${x || c || M.pm ? "" : import_app21.A.examOf(M.T) === "APTIS" ? ", đi thi được nghe hai lần" : ", đi thi chỉ được nghe một lần"}.`
        }
      ),
      loi2 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "transcript", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { children: "Lời thoại" }),
        x ? loi2 : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h: import_app21.A.markIn(loi2, ev ? [{ n: null, on: true, ...ev }] : []) })
      ] }) : null
    ] });
  }
  function GiaiThich({ M, q, i, trongBai }) {
    const h = import_app21.A.qExplain(M.T, q, M.picks[i], trongBai ? `<button class="btn btn-sm b-o ev-btn" data-ev="${i}">${import_app21.A.icon.book(15)} Xem trong bài</button>` : "");
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html15.Html, { h });
  }
  function ThanhSoCau({ M }) {
    useNhip(M, "go");
    const Q2 = M.T.qs, { done, pm } = M, sai = done ? Q2.filter((q, i) => !M.laDung(q, i)).length : 0, loc = sai ? `<div class="filters rl-only" role="group" aria-label="Lọc câu"><button data-only="all" aria-pressed="${!M.chiSai}">Tất cả <small>${Q2.length}</small></button><button data-only="bad" aria-pressed="${M.chiSai}">Câu sai, chưa làm <small>${sai}</small></button></div>` : "";
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      import_html15.Html,
      {
        h: import_app21.A.rl.nav(
          Q2.map((q, i) => ({ n: i + 1, attr: `data-rlnav="${i}"`, ans: M.daLam(q, i), fl: !done && !!M.fl[i], res: M.ketQua(q, i) })),
          { sticky: true, hint: done ? "Bấm số câu để xem lại lời giải." : pm ? "" : "Bấm số câu để nhảy tới câu đó.", extra: loc }
        )
      }
    );
  }

  // man/luyen-tap/may.ts
  var import_app22 = __toESM(require_app());
  var MayDe = class extends May {
    constructor(T2, pm, chu6 = null, cu = null) {
      super();
      __publicField(this, "T", T2);
      __publicField(this, "pm", pm);
      __publicField(this, "chu", chu6);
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
      __publicField(this, "tmr", import_app22.A.tm.blank());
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
      import_app22.A.rl.reset(this.K);
      this.DK = "itts-exam-" + T2.id + (pm ? "-l" : "");
      this.DS = pm ? localStorage : sessionStorage;
      if (chu6) this.nhan(chu6.doc() || null);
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
      this.started = T2.skill === "speaking" || pm || !!this.clk || !!cu;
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
      import_app22.A.sn.flush();
      this.luu();
    }
    dung() {
      if (this.run) this.run();
      this.run = null;
      import_app22.A.tts.stop();
      import_app22.A.ghi.stop();
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
    }
    /* ---------- Chấm ---------- */
    /* Dạng khác trắc nghiệm (đúng sai, chọn nhiều, điền từ...): picks[i] là trạng thái làm bài của qt.js. chk[i]: đã bấm Kiểm tra (không bấm giờ) */
    daLam(q, i) {
      return import_app22.A.qIsT(q) ? !!this.picks[i] && import_app22.A.qt.done(q, this.picks[i]) : this.picks[i] != null;
    }
    laDung(q, i) {
      return import_app22.A.qRight(q, this.picks[i]);
    }
    soLam() {
      return this.T.qs.filter((q, i) => this.daLam(q, i)).length;
    }
    hienKq(i) {
      return this.done || this.pm && !!this.chk[i];
    }
    ketQua(q, i) {
      const co = import_app22.A.qPts(q, this.picks[i]).r > 0, k = this.laDung(q, i) ? "good" : co ? "some" : "bad";
      if (this.done) return !this.daLam(q, i) && !co ? "skip" : k;
      return this.pm && this.chk[i] && this.daLam(q, i) ? k : null;
    }
    diem() {
      return import_app22.A.setPts(this.T.qs, this.picks);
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
      return P ? import_app22.A.rl.paras(P.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev }) : null;
    }
    /* ---------- Đồng hồ ---------- */
    chayGio() {
      if (this.T.skill === "speaking" || this.pm || this.done || !this.started) return;
      if (this.run) this.run();
      this.run = null;
      if (!this.clk) this.clk = import_app22.A.clk.make(this.left);
      else if (import_app22.A.clk.resume(this.clk)) import_app22.A.clk.warn(this.DK);
      this.left = import_app22.A.clk.secs(this.clk);
      this.luu();
      if (this.left <= 0) return this.nop(true);
      this.nhip();
      this.run = import_app22.A.clk.run(this.clk, {
        save: () => this.luu(),
        end: () => {
          this.left = 0;
          this.nop(true);
        },
        flag: () => import_app22.A.clk.warn(this.DK),
        tick: (L) => {
          this.left = L;
          this.nhip();
        }
      });
    }
    /* ---------- Làm bài ---------- */
    chon(i, k) {
      if (this.done || this.pm && this.chk[i]) return;
      if (!this.pm) import_app22.A.tm.pick(this.tmr, i, k, this.picks[i], this.T.mins * 60 - this.left);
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
      const q = this.T.qs[i], d = this.laDung(q, i), z = !d && import_app22.A.qIsT(q) ? import_app22.A.qPts(q, this.picks[i]) : null;
      this.chk[i] = 1;
      import_app22.A.tieng(d ? "ok" : z && z.r > 0 && z.n > 1 ? "some" : "no");
      import_app22.A.recordQ(this.T, i, d, this.picks[i]);
      if (!import_app22.A.qIsT(q)) {
        import_app22.A.tts.stop();
        this.dangNghe = null;
      }
      this.luu();
      this.ve();
      const m = this.choDapAn(i);
      if (m && innerWidth > 900) m.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    choDapAn(i) {
      return this.goc && this.goc.querySelector(`mark[data-evn="${i}"]`);
    }
    xemTrongBai(i) {
      const y = scrollY;
      this.ve();
      const m = this.choDapAn(i);
      if (!m) return;
      import_app22.A.rl.moBai(m.closest("[data-rlwrap]"), y);
      m.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    phat(i) {
      if (this.dangNghe === i) {
        import_app22.A.tts.stop();
        this.dangNghe = null;
      } else if (import_app22.A.tts.play(this.T.qs[i].audio, () => {
        this.dangNghe = null;
        this.ve();
      }))
        this.dangNghe = i;
      else import_app22.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
      this.ve();
    }
    tuCham(i) {
      this.checks[i] = !this.checks[i];
      this.luu();
      this.ve();
    }
    viet(t4) {
      this.text = t4;
      this.luu();
      this.ve();
    }
    toiCau(i) {
      import_app22.A.rl.jump(this.goc && this.goc.querySelector("[data-rlwrap]"), i);
    }
    /* ---------- Nộp, làm lại ---------- */
    /* Phần Viết của đề Tổng hợp mà chưa đủ chữ: nút Nộp đổi thành câu nhắc, bấm lần nữa mới nộp */
    ngan() {
      return !!this.chu && this.T.skill === "writing" && import_app22.A.words(this.text) < this.T.min;
    }
    hoiNop() {
      if (this.ngan() && !this.nhacNgan) {
        this.nhacNgan = true;
        return this.ve();
      }
      const Q2 = this.T.qs, trong = Q2 ? Q2.map((q, i) => this.daLam(q, i) ? -1 : i).filter((i) => i >= 0) : [];
      if (!trong.length) return this.nop(false);
      import_app22.A.hoiTrong(
        trong.map((i) => i + 1),
        import_app22.A.uiTx(this.pm ? "lsTrongXem" : "lsTrongNop")
      ).then((v) => {
        if (!this.goc || this.done) return;
        if (v) this.nop(false);
        else this.toiCau(trong[0]);
      });
    }
    nop(hetGio) {
      if (this.done) return;
      const { T: T2, picks, pm, clk } = this, Q2 = T2.qs, S = import_app22.A.store;
      this.dung();
      this.done = true;
      if (this.chu) this.luu();
      else this.DS.removeItem(this.DK);
      if (Q2) {
        const { r, n } = this.diem(), dong = Q2.map((q, i) => this.daLam(q, i) || !!(import_app22.A.qIsT(q) && picks[i] && import_app22.A.qt.filled(q, picks[i]))), trang = !dong.some(Boolean);
        Q2.forEach((q, i) => {
          if (dong[i] && (!pm || !this.chk[i] && this.daLam(q, i))) import_app22.A.recordQ(T2, i, this.laDung(q, i), picks[i]);
        });
        if (this.chu) this.chu.xong();
        else {
          import_app22.A.weakNudge();
          S.addTest({
            id: T2.id,
            title: T2.title + (pm ? "" : " (có bấm giờ)"),
            skill: T2.skill,
            ...trang ? { trang: 1 } : { score10: Math.round(r / (n || 1) * 20) / 2 },
            ...!trang && dong.filter(Boolean).length * 2 < Q2.length ? { phan: 1 } : {},
            r,
            n,
            flags: import_app22.A.clk.sum([clk])
          });
        }
        if (!trang) S.markDay();
      } else {
        if (this.chu) this.chu.xong();
        else S.addTest({ id: T2.id, title: T2.title, skill: T2.skill, words: import_app22.A.words(this.text), flags: import_app22.A.clk.sum([clk]) });
        if (import_app22.A.words(this.text)) S.markDay();
      }
      if (!this.chu && T2.skill !== "speaking") {
        import_app22.A.saveLast(T2, { pm: pm ? 1 : 0, left: this.left, clk, picks, text: this.text, checks: this.checks, tmr: this.tmr });
        S.save();
      }
      if (hetGio) dongHoiNop();
      if (hetGio) import_app22.A.toast("Hết giờ, bài đã được nộp.");
      this.ve();
      import_app22.A.rl.veCau(this.goc && this.goc.querySelector("[data-rlwrap]"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    tuDau() {
      if (this.cu) {
        import_app22.A.loc.hash = import_app22.A.url.exam(this.T.id, this.pm);
        return;
      }
      this.dung();
      this.DS.removeItem(this.DK);
      this.left = this.T.mins * 60;
      this.clk = null;
      this.tmr = import_app22.A.tm.blank();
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
      import_app22.A.rl.reset(this.K);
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
    soan(i, o) {
      const s = this.T.stages[i];
      return { key: import_app22.A.sn.key(this.T.mixOf ? this.T.mixOf.id : this.T.id, s.q), lim: s.lim, hints: s.mind, ...o };
    }
    soanNay() {
      const s = this.T.stages && this.pm && this.T.stages[this.stage];
      return s ? this.soan(this.stage, { run: !!this.sp && this.sp.phase === "speak" }) : null;
    }
    baiSoan(i) {
      return this.pm && !!import_app22.A.sn.html(this.soan(i, { done: true }));
    }
    /* Đã soạn bài thì nói luôn, khỏi chờ giờ chuẩn bị */
    chuanBi() {
      const o = this.soanNay();
      return o && import_app22.A.sn.text(o.key).trim() ? 0 : this.T.stages[this.stage].prep || 0;
    }
    luot(phase, giay) {
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
      if (phase === "speak") import_app22.A.ghi.start(this.gk(this.stage));
      else import_app22.A.ghi.stop();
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
      import_app22.A.ghi.stop(() => this.goc && this.ve());
      this.ve();
    }
    sangCau(buoc) {
      const T2 = this.T;
      import_app22.A.ghi.stop();
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
      this.sp = null;
      this.stage += buoc;
      if (this.stage >= T2.stages.length) {
        this.done = true;
        if (this.chu) {
          this.luu();
          this.chu.xong();
        } else import_app22.A.store.addTest({ id: T2.id, title: T2.title, skill: "speaking", words: 0 });
        import_app22.A.store.markDay();
      }
      if (this.chu) this.luu();
      this.ve();
    }
    /* ---------- Mảnh dùng chung còn là chuỗi HTML ---------- */
    cauCua(o) {
      const k = o.closest("[data-pq]");
      if (!k || this.done) return null;
      const i = +k.dataset.pq;
      return this.pm && this.chk[i] ? null : i;
    }
    bam(b) {
      const d = b.dataset;
      if (d.sn) {
        const o = this.soanNay();
        if (o) import_app22.A.sn.click(d, o);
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
      const q = this.T.qs[i], dd = Object.assign({}, d), v = this.picks[i] = this.picks[i] || import_app22.A.qt.fresh(q);
      import_app22.A.qt.click(q, v, d, this.ve);
      this.luu();
      this.ve();
      import_app22.A.qt.refocus(this.goc && this.goc.querySelector(`[data-pq="${i}"]`), dd);
    }
    goChu(o) {
      if (o.id === "sn-t") {
        const s = this.soanNay();
        if (!s) return;
        import_app22.A.sn.input(o, s);
        if (!this.said && import_app22.A.sn.enough(s)) {
          this.said = true;
          if (this.chu) this.luu();
        }
        return this.nhip("go");
      }
      if (!o.dataset || o.dataset.qin == null) return;
      const i = this.cauCua(o);
      if (i == null) return;
      const q = this.T.qs[i], v = this.picks[i] = this.picks[i] || import_app22.A.qt.fresh(q);
      import_app22.A.qt.input(q, v, o);
      this.luu();
      this.nhip("go");
    }
  };

  // man/luyen-tap/mayTongHop.ts
  var import_app23 = __toESM(require_app());
  var daVao = (d) => !!(d && (d.done || Object.keys(d.picks || {}).length || (d.text || "").trim() || (d.stage || 0) > 0));
  var MayTongHop = class extends May {
    constructor(P) {
      super();
      __publicField(this, "P", P);
      __publicField(this, "at");
      /* -1: danh sách phần */
      __publicField(this, "phan", null);
      __publicField(this, "luot", 0);
      /* mỗi lần mở một phần là một lượt mới */
      __publicField(this, "B");
      __publicField(this, "noi", import_app23.A.loc.hash);
      __publicField(this, "hen");
      __publicField(this, "ghi", () => {
        clearTimeout(this.hen);
        import_app23.A.store.save();
      });
      __publicField(this, "quayLai", () => {
        if (import_app23.A.loc.hash !== this.noi) return;
        const h = history.state;
        this.mo(h && h.mx === this.P.id && this.B[h.i] ? h.i : -1);
      });
      this.B = P.blocks;
      const h = history.state;
      this.at = import_app23.A.PV ? import_app23.A.PV.mix != null && this.B[import_app23.A.PV.mix] ? import_app23.A.PV.mix : -1 : h && h.mx === P.id && this.B[h.i] ? h.i : -1;
      this.moPhan();
    }
    tui() {
      const s = import_app23.A.store.get();
      return s.mix = s.mix || {};
    }
    bai() {
      return this.tui()[this.P.id] || { p: {} };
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
      return import_app23.A.skMeta(this.B[i].skill).name;
    }
    /* "phần 2: Đọc email", bỏ "(Part 3)" cho nút gọn */
    nhan(i) {
      const so2 = import_app23.A.uiTx("mixPartNo", { n: i + 1, tong: this.B.length }).split("/")[0];
      return `${so2.charAt(0).toLowerCase() + so2.slice(1)}: ${(this.B[i].title || this.tenKyNang(i)).replace(/\s*\([^)]*\)$/, "")}`;
    }
    /* Phần Viết để trống, phần Nói chưa bấm nói câu nào: xong nhưng ghi Bỏ qua */
    boQua(i) {
      const B = this.B[i], d = this.st(i) || {};
      return !B.qs && !(B.stages ? d.said : (d.text || "").trim());
    }
    /* Đúng / tổng số ý máy chấm được của một phần (null: phần tự chấm) */
    diem(i) {
      const B = this.B[i];
      return B.qs ? import_app23.A.setPts(B.qs, (this.st(i) || {}).picks) : null;
    }
    tong() {
      return this.B.reduce(
        (t4, b, i) => {
          const s = this.diem(i);
          return s ? { r: t4.r + s.r, n: t4.n + s.n } : t4;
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
    ketThuc() {
      const D = this.bai(), P = this.P;
      if (D.fin || !this.hetPhan()) return;
      D.fin = 1;
      const { r, n } = this.tong();
      import_app23.A.store.addTest({ id: P.id, title: P.title, skill: "mixed", ...n ? { score10: Math.round(r / n * 20) / 2, r, n } : {} });
    }
    chuCua(i) {
      return {
        doc: () => this.st(i),
        luu: (d) => {
          if (!daVao(d) && !this.st(i)) return;
          const T2 = this.tui(), D = T2[this.P.id] = T2[this.P.id] || { p: {} };
          const doi = !!(D.p[i] || {}).done !== !!d.done;
          D.p[i] = d;
          if (doi) this.nhip("go");
          if (!d.done) D.fin = 0;
          clearTimeout(this.hen);
          this.hen = setTimeout(this.ghi, 400);
        },
        xong: () => {
          this.ghi();
          this.ketThuc();
        },
        hoiLai: (lam) => {
          this.hoi("mixRedoPartAsk", "mixRedoPartText", "mixRedoPart").then((y) => {
            if (y && this.goc && this.at === i) lam();
          });
        }
      };
    }
    hoi(ten, chu6, nut) {
      const t4 = (k) => import_app23.A.esc(import_app23.A.uiTx(k));
      return import_app23.A.dialog({ title: t4(ten), html: `<p class="muted">${t4(chu6)}</p>`, ok: t4(nut), cancel: "Hủy", cls: "dlg-sm" });
    }
    moPhan() {
      this.phan = this.at < 0 ? null : new MayDe(import_app23.A.mixPart(this.P, this.at), true, this.chuCua(this.at));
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
      if (import_app23.A.PV) return this.mo(i);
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
      this.hoi("mixRedoAsk", "mixRedoText", "mixRedoAll").then((y) => {
        if (!y) return;
        delete this.tui()[this.P.id];
        this.ghi();
        this.mo(-1);
      });
    }
    vao() {
      addEventListener("popstate", this.quayLai);
      addEventListener("pagehide", this.ghi);
    }
    ra() {
      removeEventListener("popstate", this.quayLai);
      removeEventListener("pagehide", this.ghi);
      if (this.phan) this.phan.go();
      this.ghi();
    }
  };

  // man/luyen-tap/TongHop.tsx
  var import_react16 = __toESM(require_react());
  var import_app24 = __toESM(require_app());
  var import_chung23 = __toESM(require_chung());
  var import_html16 = __toESM(require_html());
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  var t2 = import_app24.A.uiTx;
  function Thanh({ H: H2 }) {
    useNhip(H2, "go");
    const { P, B, at } = H2, day = (0, import_react16.useRef)(null);
    (0, import_react16.useLayoutEffect)(() => {
      const n = day.current, on = n && n.querySelector(".mk-step.on");
      if (on) n.scrollLeft = on.offsetLeft - n.offsetLeft - 40;
    }, [at]);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("header", { className: "exam-bar mx-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "row", style: { gap: 12 }, children: [
        at < 0 ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("a", { className: "ib", href: "#/luyen-tap", "aria-label": "Thoát bài luyện", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Icon, { ve: "back" }) }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "ib", "data-mix": -1, "aria-label": t2("mixBack"), title: t2("mixBack"), onClick: () => H2.toi(-1), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "eyebrow", children: `${import_app24.A.mixMeta.name} · ${import_app24.A.examOf(P)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: P.title })
        ] })
      ] }),
      at < 0 && !Object.keys(H2.bai().p).length ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("nav", { className: "mk-steps", "aria-label": "Các phần của đề", ref: day, children: B.map((b, i) => {
        const xong = H2.xong(i) && !H2.boQua(i);
        return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
          "button",
          {
            className: "mk-step" + (i === at ? " on" : xong ? " done" : ""),
            "data-mix": i,
            "aria-current": i === at ? "step" : void 0,
            "aria-label": H2.nhan(i),
            onClick: () => H2.toi(i),
            children: [
              xong ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Icon, { ve: "check", s: 13 }) : null,
              `${xong ? " " : ""}${i + 1} ${H2.tenKyNang(i)}`
            ]
          },
          i
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        import_html16.Html,
        {
          h: import_app24.A.reportBtn(
            { where: P.title + (at < 0 ? "" : " · " + H2.nhan(at)), key: "PRACTICE", path: [import_app24.A.PRACTICE.indexOf(P)].concat(at < 0 ? [] : ["blocks", at]) },
            "bar"
          )
        }
      )
    ] });
  }
  function DanhSachPhan({ H: H2 }) {
    const { P, B } = H2, EX = import_app24.A.examOf(P), het = H2.hetPhan(), ke = H2.ke(), { r, n } = H2.tong(), tl = (i) => {
      const s = H2.diem(i);
      return s && s.n ? s.r / s.n : 1;
    }, yeu = B.reduce((w, b, i) => tl(i) < 0.7 && (w < 0 || tl(i) < tl(w)) ? i : w, -1), mua = !import_app24.A.examOn(EX), tuCham = B.some((b) => !b.qs), bo = B.filter((b, i) => H2.xong(i) && H2.boQua(i)).length, cu = het ? null : import_app24.A.store.get().tests.find((x) => x.id === P.id && x.score10 != null);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "exam", style: cot(760), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "stack", children: [
      het ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("section", { className: "card pad score rl-score mx-res", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Be, { mood: !n || r / n >= 0.7 ? "happy" : r / n >= 0.5 ? "think" : "sad", s: 72 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "eyebrow", children: t2("mixAll") }),
          n ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "big", children: [
              r,
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/" + n })
            ] }),
            tuCham ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "muted", children: t2("mixResult", { dung: r, tong: n }) }) : null,
            bo ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "mx-weak", children: t2("mixSkipped", { n: bo }) }) : null,
            yeu >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "mx-weak", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: t2("mixWeak", { phan: H2.nhan(yeu) }) }) }) : null
          ] }) : null
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("section", { className: "card pad stack mx-home", children: [
        het ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("span", { className: "tag t-gray", children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Icon, { ve: "clock", s: 13 }),
              " " + t2("mixAbout", { phut: P.mins })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_html16.Html, { h: import_app24.A.diffTag(P.level) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { children: P.title }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "muted", children: P.desc }),
          cu ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "mx-weak", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: t2("mixLast", { diem: cu.score10.toFixed(1) }) }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "mx-list", children: B.map((b, i) => {
          const m = import_app24.A.skMeta(b.skill), s = H2.diem(i);
          const nhan = H2.xong(i) ? s ? [s.r / s.n < 0.7 ? "t-amb" : "t-grn", t2("mixOkOf", { dung: s.r, tong: s.n })] : ["t-gray", t2(H2.boQua(i) ? "mixSkip" : "mixSelf")] : daVao(H2.st(i)) ? ["t-amb", t2("mixDoing")] : null;
          return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { className: "mx-row", "data-mix": i, onClick: () => H2.toi(i), children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Icon, { ve: m.icon, s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("span", { className: "mx-t", children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: b.title || m.name }),
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("small", { children: `${m.name} · ${b.qs ? b.qs.length + " câu" : b.stages ? b.stages.length + " câu nói" : "Từ " + b.min + " từ"}` })
            ] }),
            nhan ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "tag " + nhan[0], children: nhan[1] }) : null
          ] }, i);
        }) }),
        het ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("p", { className: "muted mx-note", children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung23.Icon, { ve: "info", s: 15 }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: t2("mixNote") + (tuCham ? " " + t2("mixNoteOwn") : "") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "row mx-acts", children: het ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
          import_app24.A.wbook && !(import_app24.A.auth && import_app24.A.auth.guest) ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_html16.Html, { h: import_app24.A.wbook.link("p", P.id) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "btn b-o", "data-mixall": "", onClick: () => H2.lamLaiHet(), children: t2("mixRedoAll") }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("a", { className: "btn " + (mua || import_app24.A.wbook && import_app24.A.wbook.count("p", P.id) ? "b-o" : "b-r"), href: "#/luyen-tap", children: t2("mixOther") }),
          mua ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "btn b-r", "data-testbuy": EX, children: (t2("testLockB") || "Xem khóa {ky}").replace("{ky}", EX) }) : null
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "btn b-r", "data-mix": ke, onClick: () => H2.toi(ke), children: t2(import_app24.A.mixState(P).on ? "mixGoPart" : "mixStart", { phan: H2.nhan(ke) }) + " ›" }) })
      ] })
    ] }) });
  }
  function ChanPhan({ H: H2 }) {
    const k = H2.ke();
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "mk-foot mx-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: H2.phan.lamLai, children: t2("mixRedoPart") }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "btn b-r", "data-mix": k, onClick: () => H2.toi(k), children: k < 0 ? t2("mixEnd") : t2("mixNext", { phan: H2.nhan(k) }) + " ›" })
    ] });
  }
  function TongHop({ H: H2 }) {
    const khung = useMay(H2), { at, phan: phan2, B } = H2, b = B[at];
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { ref: khung.ref, className: phan2 ? "mx-run" : "lesson", children: phan2 ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
      MotDe,
      {
        M: phan2,
        phan: {
          tren: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Thanh, { H: H2 }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "mx-h" + (b.passage || b.skill === "writing" ? "" : " mx-one"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { children: `${t2("mixPartNo", { n: at + 1, tong: B.length })} · ${b.title || H2.tenKyNang(at)}` }),
              b.note ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "muted", children: b.note }) : null
            ] })
          ] }),
          ketQua: (diem5, noi2) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("section", { className: "card pad score rl-score", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "eyebrow", children: H2.tenKyNang(at) }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "big", children: [
              diem5.split("/")[0],
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/" + diem5.split("/")[1] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_html16.Html, { h: noi2 })
          ] }) }),
          chan: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ChanPhan, { H: H2 })
        }
      },
      H2.luot
    ) : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Thanh, { H: H2 }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DanhSachPhan, { H: H2 })
    ] }) });
  }

  // man/luyen-tap/TuDangNho.tsx
  var import_app25 = __toESM(require_app());
  var import_chung24 = __toESM(require_chung());
  var import_man19 = __toESM(require_man());
  var import_jsx_runtime23 = __toESM(require_jsx_runtime());
  function TuDangNho({ T: T2 }) {
    const ve3 = (0, import_man19.useDuLieu)(), V = T2.passage && T2.passage.vocab;
    if (!V) return null;
    const S = import_app25.A.store.get(), so2 = S.pvocab = S.pvocab || {};
    const doi = (w, nghia) => {
      if (so2[w]) delete so2[w];
      else {
        so2[w] = [nghia, T2.title];
        import_app25.A.toast('Đã lưu "' + w + '" vào sổ tay');
      }
      import_app25.A.store.save();
      ve3();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: "Từ vựng đáng nhớ trong bài" }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "pv-list", children: V.map(([w, nghia]) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "pv" + (so2[w] ? " on" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { className: "pv-say", "data-pvsay": w, "aria-label": "Nghe " + w, onClick: () => import_app25.A.tts.play(w), children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_chung24.Icon, { ve: "ear", s: 14 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: w }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { children: nghia }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          "button",
          {
            className: "pv-add",
            "data-pvadd": w,
            "aria-pressed": !!so2[w],
            "aria-label": `${so2[w] ? "Đã lưu" : "Lưu vào sổ tay"}: ${w}`,
            onClick: () => doi(w, nghia),
            children: so2[w] ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_chung24.Icon, { ve: "check", s: 14 }, "1") : "＋"
          }
        )
      ] }, w)) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { className: "muted", children: "Từ đã lưu nằm trong Sổ tay của tôi." })
    ] });
  }

  // man/luyen-tap/MotDe.tsx
  var import_jsx_runtime24 = __toESM(require_jsx_runtime());
  function Diem({ M }) {
    const { T: T2, picks, pm } = M, Q2 = T2.qs, { r, n, u } = M.diem(), v35 = import_app26.A.isV35(T2), trong = Q2.reduce((t4, q, i) => t4 + (u === "ý" && import_app26.A.qIsT(q) ? import_app26.A.qt.raw(q, null).n - import_app26.A.qt.filled(q, picks[i]) : M.daLam(q, i) ? 0 : 1), 0), s10 = Math.round(r / (n || 1) * 20) / 2, g = {};
    Q2.forEach((q, i) => {
      if (M.laDung(q, i) || !M.daLam(q, i)) return;
      const t4 = import_app26.A.qtype(T2, q);
      g[t4] = (g[t4] || 0) + 1;
    });
    const wk = Object.keys(g).sort((x, y) => g[y] - g[x])[0], muc = import_app26.A.vstepLevel(s10);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.clk.note(import_app26.A.clk.sum([M.clk])) }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "card pad score rl-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "eyebrow", children: "Kết quả" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "big", children: [
            import_app26.A.num1(s10),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/10" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "muted", children: `Đúng ${r}/${n} ${u}` + (v35 ? ` · ${/^Chưa/.test(muc) ? muc.replace(/^C/, "c") : "ước tính " + muc} (đề rút gọn chỉ mang tính tham khảo)` : " (đề rút gọn, điểm quy về thang 10 chỉ để theo dõi tiến bộ)") }),
          v35 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.typeBreak(T2, picks) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.rl.say({ right: r, total: n, u, skip: trong, weak: v35 && wk && g[wk] > 1 && import_app26.A.QTYPES[wk] ? import_app26.A.QTYPES[wk].name : "" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
          import_app26.A.wbook ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.wbook.link("p", T2.id) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Làm lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { className: "btn b-r", href: "#/luyen-tap", children: "Đề khác" })
        ] })
      ] }),
      pm ? null : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.tm.practice(T2, M.tmr, picks, M.left) })
    ] });
  }
  function KetQua2({ M, phan: phan2 }) {
    if (!M.done) return null;
    if (!phan2) return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Diem, { M });
    const { r, n, u } = M.diem(), trong = M.T.qs.reduce((t4, q, i) => t4 + (u === "ý" && import_app26.A.qIsT(q) ? import_app26.A.qt.raw(q, null).n - import_app26.A.qt.filled(q, M.picks[i]) : M.daLam(q, i) ? 0 : 1), 0);
    return phan2.ketQua(`${r}/${n}`, import_app26.A.rl.say({ right: r, total: n, u, skip: trong }));
  }
  var chuNop = (M) => M.chu ? import_app26.A.uiTx("mixPartDone") : M.pm ? "Xem kết quả" : "Nộp bài";
  var NutNop = ({ M }) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-r", "data-act": "submit", onClick: () => M.hoiNop(), children: chuNop(M) });
  function DeCauHoi({ M, phan: phan2 }) {
    const { T: T2, pm, done } = M, Q2 = T2.qs, P = T2.skill === "reading" ? T2.passage : void 0;
    const cot2 = /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(KetQua2, { M, phan: phan2 }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ThanhSoCau, { M }),
      Q2.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CauDe, { M, q, i }, i)),
      done ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        P ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TuDangNho, { T: T2 }) : null,
        phan2 ? phan2.chan : null
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NutNop, { M })
    ] });
    if (!P)
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "exam", style: cot(820), ...khungDoc(M.K), children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "stack", children: cot2 }) });
    if (!done) import_app26.A.rl.start(M.K, "p");
    const dau2 = Q2.map((q, i) => done || pm && M.chk[i] ? { n: i, on: import_app26.A.rl.on(M.K, i), para: -1, ...import_app26.A.qEvidence(T2, q) } : null).filter((x) => x && x.text);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "exam rl-exam", ...khungDoc(M.K), children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.rl.tabs(M.K, M.soLam(), Q2.length) }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "sticky rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        import_html17.Html,
        {
          h: import_app26.A.rl.passage({
            key: M.K,
            title: P.title,
            paras: P.text,
            html: import_app26.A.rl.html(
              import_app26.A.rl.asked(
                P.text,
                Q2.map((q) => q.p || "")
              ),
              dau2
            )
          })
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "stack rl-col-q", children: cot2 })
    ] });
  }
  function DeViet({ M, phan: phan2 }) {
    const { T: T2, pm, done } = M, n = import_app26.A.words(M.text);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      done && !pm ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "tm-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.tm.practice(T2, M.tmr, M.picks, M.left, M.text) }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "exam ex-write", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "card pad stack", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "eyebrow", children: "Đề bài" }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { style: { fontSize: 17, lineHeight: 1.6, whiteSpace: "pre-line" }, children: T2.prompt })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("label", { htmlFor: "essay", className: "vh", children: "Bài viết" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "textarea",
            {
              id: "essay",
              className: "write",
              style: { minHeight: phan2 ? 220 : 360 },
              placeholder: "Bắt đầu viết…",
              disabled: done,
              value: M.text,
              onChange: (e) => M.viet(e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "wc" + (n >= T2.min ? " ok" : ""), id: "wc", children: `${n} / ${T2.min} từ` }),
            done ? null : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-r", "data-act": "submit", onClick: () => M.hoiNop(), children: M.nhacNgan && M.ngan() ? import_app26.A.uiTx("mixShort", { n, min: T2.min }) : phan2 ? chuNop(M) : "Nộp bài" })
          ] }),
          done && phan2 ? phan2.chan : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "stack sticky", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "card pad stack", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: "Tiêu chí tự chấm" }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "checks", children: T2.checks.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { className: "ck", "data-ck": i, "aria-pressed": !!M.checks[i], onClick: () => M.tuCham(i), children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung25.Icon, { ve: M.checks[i] ? "check" : "circle", s: 16 }),
              " " + c
            ] }, i)) })
          ] }),
          done || pm && !phan2 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(BaiMau, { chu: T2.sample, children: done && !phan2 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Viết lại" }) : null }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "card pad muted", style: { fontSize: 14 }, children: phan2 ? import_app26.A.uiTx("mixSample") : "Bài mẫu sẽ hiện sau khi bạn nộp bài. Nếu muốn xem trước, bạn bỏ tích ô Bấm giờ nhé." })
        ] })
      ] })
    ] });
  }
  function DeNoiXong({ M, phan: phan2 }) {
    const S = M.T.stages, bo = !!phan2 && !M.said, co = S.map((s, i) => !!s.sample || M.baiSoan(i) || import_app26.A.ghi.has(M.gk(i)));
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "exam", style: cot(720), children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "card end", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung25.Be, { mood: bo ? "think" : "happy", s: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: bo ? import_app26.A.uiTx("spkSkip") : "Hoàn thành phần Nói!" }),
      S.some((s) => s.sample) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "muted", children: import_app26.A.uiTx("spkDone") }) : null,
      co.some(Boolean) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "spk-rv", children: S.map(
        (s, i) => co[i] ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(XemThem, { ten: `${i + 1}. ${s.q}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.ghi.html(M.gk(i)) }),
          s.sample ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "transcript", children: s.sample }) : null,
          M.pm ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.sn.html(M.soan(i, { done: true, open: true })) }) : null
        ] }, i) : null
      ) }) : null,
      phan2 ? phan2.chan : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "chips", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Làm lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { className: "btn b-r", href: "#/luyen-tap", children: "Đề khác" })
      ] })
    ] }) });
  }
  function DeNoiLam({ M, phan: phan2 }) {
    const S = M.T.stages, s = S[M.stage], o = M.soanNay();
    if (!s) return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DeNoiXong, { M, phan: phan2 });
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "exam", style: cot(820), children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "card q-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "q-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "tag t-red", children: s.part }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: `${s.prep ? "Chuẩn bị " + import_app26.A.fmt(s.prep) : "Trả lời ngay"} · Nói ${import_app26.A.fmt(s.lim)}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DeNoi, { s }),
      o ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.sn.html(o) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ThanhNoi, { M, sp: () => M.sp, chuanBi: () => M.T.stages[M.stage] ? M.chuanBi() : 0, lim: s.lim }),
      M.sp && M.sp.phase === "end" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.ghi.html(M.gk(M.stage)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CauMau, { chu: s.sample }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "q-foot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-o", "data-act": "sprev", disabled: M.stage === 0, onClick: () => M.sangCau(-1), children: "‹ Câu trước" }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "mid", children: `${M.stage + 1}/${S.length}` }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-r", "data-act": "snext", onClick: () => M.sangCau(1), children: M.stage === S.length - 1 ? "Hoàn thành" : "Tiếp →" })
      ] })
    ] }, M.stage) });
  }
  function Thanh2({ M }) {
    const { T: T2, pm, done } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
      ThanhDe,
      {
        ve: "#/luyen-tap",
        nhan: "Thoát bài luyện",
        chan: !done && !pm ? "Bài làm dở được giữ trong tab này nhưng đồng hồ vẫn chạy khi bạn thoát. Khi hết giờ, bài tự nộp." : void 0,
        tren: `${import_app26.A.skMeta(T2.skill).name} · ${import_app26.A.examOf(T2)}`,
        ten: T2.title,
        baoLoi: { where: T2.title, key: "PRACTICE", path: [import_app26.A.PRACTICE.indexOf(T2)], ask: !!T2.qs },
        children: done ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "tag t-grn", children: "Đã nộp bài" }) : pm ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "tag mode-l", children: "Không bấm giờ" }) : T2.skill === "speaking" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "tag t-red", children: `${M.stage + 1}/${T2.stages.length}` }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(GioLam, { M, con: () => M.left, thap: 60 })
      }
    );
  }
  function ChoBatDau({ M }) {
    const { T: T2 } = M, m = import_app26.A.skMeta(T2.skill);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "exam", style: cot(760), children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "card pad stack mk-intro clk-intro", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung25.Be, { mood: "happy", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "tag " + m.tag, children: m.name }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { children: T2.title }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "muted", children: `${T2.qs ? T2.qs.length + " câu" : "Viết tối thiểu " + T2.min + " từ"} · ${T2.mins} phút` }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("ul", { className: "mk-ul", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("li", { children: "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu. Khi hết giờ, bài sẽ tự nộp." }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("li", { children: "Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ trong tab này nhưng đồng hồ vẫn chạy." }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("li", { children: "Nếu chưa muốn làm, bạn bấm Hủy để quay lại. Bài này sẽ không được tính." }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_html17.Html, { h: import_app26.A.clk.RULE })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "row clk-acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { className: "btn b-o", href: "#/luyen-tap", "data-noguard": "", children: "Hủy" }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { className: "btn b-r", "data-act": "begin", onClick: M.batDau, children: "Bắt đầu" })
      ] })
    ] }) });
  }
  function LamBai3({ M, phan: phan2 }) {
    return M.T.qs ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DeCauHoi, { M, phan: phan2 }) : M.T.skill === "writing" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DeViet, { M, phan: phan2 }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DeNoiLam, { M, phan: phan2 });
  }
  function MotDe({ M, phan: phan2 }) {
    const khung = useMay(M);
    (0, import_react17.useLayoutEffect)(() => import_app26.A.sn.after(khung.ref.current));
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "lesson", ...khung, children: M.started ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      phan2 ? phan2.tren : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Thanh2, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(LamBai3, { M, phan: phan2 }, M.lan)
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ChoBatDau, { M }) });
  }
  (0, import_man20.dangKy)("exam", (ma2, cach) => {
    const id = ma2 || "", T2 = import_app26.A.PRACTICE.find((x) => x.id === id);
    if (T2 && import_app26.A.examOff(import_app26.A.examOf(T2))) return null;
    if (!import_app26.A.guestCan("p", id) && !import_app26.A.testDone("p", id))
      return () => import_app26.A.testWall("Luyện tập", "p", id);
    if (!T2) return null;
    const cu = cach === "xem" ? import_app26.A.lastResult(id) : null;
    if (T2.skill === "mixed") {
      const H2 = new MayTongHop(T2);
      return { title: T2.title, full: true, edit: () => "#/soan/luyen-tap/mixed/" + import_app26.A.PRACTICE.indexOf(T2) + (H2.at < 0 ? "" : "/" + H2.at), than: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TongHop, { H: H2 }) };
    }
    const M = new MayDe(T2, cu ? !!cu.pm : !!cach, null, cu);
    return { title: T2.title, full: true, edit: () => `#/soan/luyen-tap/${T2.skill}/${import_app26.A.PRACTICE.indexOf(T2)}`, than: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(MotDe, { M }) };
  });

  // man/luyen-tap/LuyenNhanh.tsx
  var import_app27 = __toESM(require_app());
  var import_chung26 = __toESM(require_chung());
  var import_html18 = __toESM(require_html());
  var import_man21 = __toESM(require_man());
  var import_jsx_runtime25 = __toESM(require_jsx_runtime());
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
        import_app27.A.tts.stop();
        this.dangNghe = false;
        this.res[this.qi] = ok;
        import_app27.A.tieng(ok ? "ok" : "no");
        import_app27.A.recordQ(c.T, c.i, ok, this.pick);
        import_app27.A.store.markDay();
        if (import_app27.A.pace) import_app27.A.pace.after(import_app27.A.pace.answer(this.maNhip(), ok));
        const y0 = nut().getBoundingClientRect().top;
        this.combo = ok ? this.combo + 1 : 0;
        this.best = Math.max(this.best, this.combo);
        this.fx = true;
        this.luu();
        this.veCau();
        const n = nut();
        if (n) window.scrollBy(0, n.getBoundingClientRect().top - y0);
        if (this.qi + 1 >= this.Q.length) import_app27.A.weakNudge();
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
          import_app27.A.tts.stop();
          this.dangNghe = false;
        } else if (import_app27.A.tts.play(this.cau.q.audio, () => {
          this.dangNghe = false;
          this.ve();
        }))
          this.dangNghe = true;
        else import_app27.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
        this.veCau();
      });
      __publicField(this, "sau", () => {
        if (this.pick == null) return;
        this.qi++;
        this.pick = this.sel = this.muonCau = null;
        this.luu();
        if (this.xong) {
          const r = this.dung(), n = this.Q.length;
          this.tEnd = performance.now();
          if (this.daily) import_app27.A.luyenNhanh.ghiNgay(r, n);
          if (this.bai) {
            this.bai.res = { r, n, at: Date.now() };
            import_app27.A.store.save();
          }
        }
        this.veCau(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      __publicField(this, "lai", () => {
        this.ma = Date.now().toString(36);
        this.Q = import_app27.A.luyenNhanh.chon(this.kind, this.bai);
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
        if (v && v.d === import_app27.A.today() && v.h === maBai && Array.isArray(v.ks) && Array.isArray(v.res) && v.qi < v.ks.length) {
          const L = v.ks.map((k) => import_app27.A.luyenNhanh.lai(k));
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
      return this.pick != null ? this.muonCau !== false : this.muon != null ? this.muon : import_app27.A.rule("passageOpen") !== false;
    }
    luu() {
      try {
        if (this.xong || !this.res.length) localStorage.removeItem(this.SK);
        else {
          const { qi, pick, res, combo, best } = this;
          localStorage.setItem(
            this.SK,
            JSON.stringify({ d: import_app27.A.today(), h: this.maBai, ks: this.Q.map((x) => x.k), qi, pick, res, combo, best, run: this.ma, s: Math.round((performance.now() - this.t0) / 1e3) })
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
      if (!import_app27.A.pace) return;
      if (this.xong) return import_app27.A.pace.leave();
      const c = this.cau;
      if (this.pick == null) import_app27.A.pace.start(this.maNhip(), { kd: "q." + c.t, sk: c.T.skill, e: import_app27.A.pace.est.drill(c.T, c.q), rd: import_app27.A.luyenNhanh.daGap(c.k) });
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
      if (this.tiep) import_app27.A.toast(import_app27.A.uiTx("drGo"));
      this.tiep = false;
      if (this.daily) this.nhipGio = setInterval(() => this.nhip(), 1e3);
    }
    ra() {
      if (this.nhipGio) clearInterval(this.nhipGio);
      this.nhipGio = null;
      import_app27.A.tts.stop();
      if (import_app27.A.pace) import_app27.A.pace.pause();
    }
  };
  function HangCham({ M }) {
    const { Q: Q2, qi, res, fx } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ol", { className: "dr-dots", "aria-label": `Tiến độ ${Math.min(qi + 1, Q2.length)}/${Q2.length}`, children: Q2.map((x, i) => {
      const st = res[i] === true ? "ok" : res[i] === false ? "no" : i === qi ? "cur" : "";
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("li", { className: st + (fx && i === qi ? " pop" : ""), title: `Câu ${i + 1}: ${import_app27.A.QTYPES[x.t].name}`, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: st === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: "check", s: 14 }) : st === "no" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: "x", s: 14 }) : i + 1 }) }, i);
    }) });
  }
  function GioNhanh({ M }) {
    useNhip(M);
    const L = M.con();
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "dr-pill tm" + (L < 60 ? " low" : ""), id: "dr-t", "aria-label": "Thời gian còn lại", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: "clock", s: 15 }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: import_app27.A.fmt(L) })
    ] });
  }
  function DauCau({ M }) {
    const { pick, combo, qi, fx, cau } = M, ok = pick != null && pick === cau.q.a, D = import_app27.A.QTYPES[cau.t], mood = pick == null ? "think" : ok ? combo >= 3 ? "combo" : "ok" : "sad", noi2 = pick == null ? import_app27.A.line("think", qi) : ok ? combo >= 3 ? import_app27.A.line("combo", combo, combo) : import_app27.A.line("ok", qi + M.res.length) : import_app27.A.line("no", qi);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-hero" + (fx ? " fx" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dr-bd", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.buddyArt(mood, 64) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-say", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("small", { children: [
          `Câu ${qi + 1}/${M.Q.length} · `,
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: D.name }),
          ` · ${D.skill === "reading" ? "Đọc" : "Nghe"}`
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: noi2 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-pills", children: [
        M.daily ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(GioNhanh, { M }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "dr-pill cb" + (combo >= 2 ? " on" : "") + (fx && combo >= 2 ? " pop" : ""), title: "Số câu đúng liên tiếp", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: "flame", s: 15 }),
          ` x${combo}`
        ] })
      ] })
    ] });
  }
  function BaiDoc({ M, dau: dau2 }) {
    const { T: T2 } = M.cau, P = T2.passage, mo2 = M.mo;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-src", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dr-src-k", children: "Bài đọc" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-src-t", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: P.title }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: `${P.text.length} đoạn · ${T2.title}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { className: "btn btn-sm " + (mo2 || M.pick != null ? "b-o" : "b-r"), "data-act": "ptoggle", "aria-expanded": mo2, "aria-controls": "dr-pass", onClick: M.moBai, children: mo2 ? "Thu gọn" : "Xem bài đọc" })
      ] }),
      mo2 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "passage" + (M.truot ? " p-in" : ""), id: "dr-pass", tabIndex: 0, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.passageHTML(T2, dau2 ? [{ n: null, on: true, ...dau2 }] : []) }) }) : null
    ] });
  }
  function BaiNghe({ M, dau: dau2 }) {
    const { q } = M.cau, loi2 = M.pick != null ? import_app27.A.qt.scriptOf(q) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "audio", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { className: "play" + (M.dangNghe ? " on" : ""), "data-act": "play", "aria-label": "Nghe đoạn", onClick: M.phat, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: M.dangNghe ? "stop" : "play" }) }),
        import_app27.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.tts.speedBtn() }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: "Bấm để nghe" }),
          M.pick == null ? "Khi luyện, bạn nghe lại được." : ""
        ] })
      ] }),
      loi2 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "transcript", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.markIn(loi2, dau2 ? [{ n: null, on: true, ...dau2 }] : []) }) }) : null
    ] });
  }
  function MotCau({ M }) {
    const { pick, sel, cau, qi } = M, { T: T2, q, i } = cau, doc3 = T2.skill === "reading", dau2 = pick != null ? import_app27.A.qEvidence(T2, q) : null, noi2 = `${T2.title} · Câu ${i + 1}`, key = import_app27.A.optTxt(q.opts, q.a);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(DauCau, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HangCham, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("section", { className: "card pad dr", children: [
        doc3 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(BaiDoc, { M, dau: dau2 }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(BaiNghe, { M, dau: dau2 }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "eq-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h4", { children: q.p }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "rl-acts", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
            import_html18.Html,
            {
              h: import_app27.A.askCtx(
                { where: "Luyện nhanh · " + noi2, part: doc3 ? "reading" : "listen", q: q.p || "", mine: import_app27.A.optTxt(q.opts, pick), right: pick != null ? key : "", opts: q.opts, key },
                "sm"
              ) + import_app27.A.reportBtn({ where: noi2, key: "PRACTICE", path: [import_app27.A.PRACTICE.indexOf(T2), "qs", i] }, "sm")
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(PhuongAn, { opts: q.opts, chon: pick != null ? pick : sel, dung: pick != null ? q.a : void 0, khoa: (k) => ({ "data-pk": String(k) }), bam: M.chon }),
        pick != null ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.qExplain(T2, q, pick) }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "chips dr-next", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { className: "btn b-r", "data-act": "next", onClick: M.sau, children: [
            (qi + 1 < M.Q.length ? "Câu tiếp" : "Xem kết quả") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: "next", s: 16 })
          ] }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dr-chk", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { className: "btn " + (sel == null ? "b-x" : "b-g"), "data-act": "check", disabled: sel == null, onClick: M.kiemTra, children: "Kiểm tra" }) })
      ] }, qi)
    ] });
  }
  var PhaoGiay = () => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "confetti", "aria-hidden": "true", children: Array.from({ length: 14 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { style: { "--x": `${i * 37 % 100}%`, "--d": `${i % 5 * 0.12}s`, "--r": `${i * 53 % 360}deg` } }, i)) });
  var O3 = ({ so: so2, chu: chu6, cls }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-tile " + cls, children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: so2 }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: chu6 })
  ] });
  function KetQua3({ M }) {
    const { Q: Q2, res, daily } = M, r = M.dung(), n = Q2.length, k = r >= n - 1 ? "win" : r >= n * 0.7 ? "ok" : r >= n / 2 ? "mid" : "meh";
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("section", { className: "card dr-end", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-end-hero", children: [
        k === "win" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(PhaoGiay, {}) : null,
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.buddyArt(k === "win" ? "win" : k === "ok" ? "ok" : k === "mid" ? "think" : "sad", 104) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "eyebrow", children: daily ? "Luyện nhanh 5 phút" : "Luyện dạng " + import_app27.A.QTYPES[M.kind].name }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h2", { children: k === "win" ? "Xuất sắc!" : k === "ok" ? "Làm tốt lắm!" : k === "mid" ? import_app27.A.uiTx("drMidT", { r, n }) : "Cố thêm chút nữa nhé!" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "dr-end-say", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: `${import_app27.A.buddyName()}: ${k === "mid" ? import_app27.A.esc(import_app27.A.uiTx("drMidS")) : import_app27.A.line(k, r)}` }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-end-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HangCham, { M }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dr-tiles", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(O3, { so: `${r}/${n}`, chu: "Câu đúng", cls: "g" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(O3, { so: "x" + M.best, chu: "Combo", cls: "c" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(O3, { so: import_app27.A.fmt(Math.round((M.tEnd - M.t0) / 1e3)), chu: "Thời gian", cls: "t" })
        ] }),
        daily ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "dr-streak", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: "flame", s: 16 }),
          " Đã giữ chuỗi ngày học hôm nay. Chuỗi hiện tại: ",
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: `${import_app27.A.store.streak()} ngày` }),
          "."
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "tb", children: Q2.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: res[i] ? "ok" : "no", children: [
          `${i + 1}. ${import_app27.A.QTYPES[x.t].name} `,
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung26.Icon, { ve: res[i] ? "check" : "x", s: 14 })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "chips", children: [
          import_app27.A.wbook && res.some((x) => x === false) ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: import_app27.A.wbook.link("p", "") }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { className: "btn b-o", href: "#/luyen-tap", children: "Về Luyện tập" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { className: "btn b-r", "data-act": "again", onClick: M.lai, children: daily ? "Thêm 5 câu" : "Luyện tiếp dạng này" })
        ] })
      ] })
    ] });
  }
  function LuyenNhanh({ M }) {
    const khung = useMay(M);
    (0, import_man21.useChan)(!M.xong && (M.qi > 0 || M.pick != null) ? "Bạn đang làm dở lượt luyện này. Nếu thoát ra, hôm nay vào lại là làm tiếp từ câu này." : null);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { id: "dr-root", className: "stack dr-wrap", ...khung, children: M.xong ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(KetQua3, { M }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(MotCau, { M }) });
  }
  (0, import_man21.dangKy)("drill", (kind0, maBai) => {
    const bai = import_app27.A.luyenNhanh.bai(maBai);
    if (maBai && !bai) return null;
    const kind = bai ? bai.t : kind0 || "", daily = kind === "daily";
    if (!daily && !import_app27.A.QTYPES[kind]) return null;
    const Q2 = import_app27.A.luyenNhanh.chon(kind, bai);
    if (!Q2.length && !bai) {
      const de = import_app27.A.luyenNhanh.coDe(kind);
      if (de) return () => import_app27.A.testWall("Luyện tập", "p", de, !daily);
    }
    if (!Q2.length) return null;
    const M = new MayNhanh(kind, bai, maBai || "", Q2);
    return {
      title: daily ? "Luyện nhanh 5 phút" : bai ? import_app27.A.uiTx("hwTitle") + ": " + import_app27.A.QTYPES[kind].name : "Luyện dạng " + import_app27.A.QTYPES[kind].name,
      edit: () => daily ? "#/soan/luyen-tap" : "#/dang-cau-hoi",
      crumb: ["#/luyen-tap", "Luyện tập"],
      than: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LuyenNhanh, { M })
    };
  });

  // man/luyen-tap/SoCauSaiDe.tsx
  var import_react18 = __toESM(require_react());
  var import_app28 = __toESM(require_app());
  var import_chung27 = __toESM(require_chung());
  var import_html19 = __toESM(require_html());
  var import_man22 = __toESM(require_man());
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  var SO = {
    p: { ten: "Luyện tập", ve: "#/luyen-tap", phu: "luyện đề và luyện nhanh", cach: "Làm đề Đọc, Nghe hoặc Luyện nhanh", edit: "#/soan/luyen-tap", url: () => import_app28.A.url.practiceWrong() },
    m: { ten: "Thi thử", ve: "#/thi-thu", phu: "thi thử (Nghe, Đọc)", cach: "Làm xong một đề thi thử", edit: "#/soan/thi-thu", url: () => import_app28.A.url.mockWrong() }
  };
  var CHU = "ABCDEFGHIJ";
  var cacDoan = (t4) => t4 == null ? [] : Array.isArray(t4) ? t4 : [t4];
  function doanVan(r) {
    const c = r.ctx;
    if (!c) return null;
    if (c.k === "pp") {
      const T3 = import_app28.A.practiceOf(c.id);
      return T3 && T3.passage ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: T3.passage.title }),
        T3.passage.text.map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: i + 1 }),
          " " + p2
        ] }, i))
      ] }) : null;
    }
    const T2 = import_app28.A.MOCKS.find((x) => x.id === c.id);
    if (c.k === "mr") {
      const P2 = T2 && T2.R && T2.R[c.pass];
      return P2 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: P2.title }),
        cacDoan(P2.text).map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: p2 }, i))
      ] }) : null;
    }
    const P = phanCua(r);
    if (!P || P.audio != null || !(P.text || P.notices || P.docs)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      cacDoan(P.text).map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: p2 }, i)),
      (P.notices || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: x[0] }),
        " " + x[1]
      ] }, "n" + i)),
      (P.docs || []).map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: d.h }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("br", {}),
        d.body
      ] }, "d" + i))
    ] });
  }
  var phanCua = (r) => {
    const c = r.ctx, T2 = c.k === "a2" ? import_app28.A.MOCKS.find((x) => x.id === c.id) : void 0;
    return T2 && T2.secs && T2.secs[c.si] ? T2.secs[c.si].parts[c.pi] : void 0;
  };
  function KemCau({ r, lamLai }) {
    const nghe2 = r.au ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      "button",
      {
        className: "btn btn-sm b-o",
        "data-wbplay": r.k,
        onClick: () => {
          if (!import_app28.A.tts.play(r.au)) import_app28.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "headphones", s: 15 }),
          " Nghe lại"
        ]
      }
    ) : null, P = r.ctx && r.ctx.k === "a2" ? phanCua(r) : void 0, bo = P && P.type === "sets" ? (P.sets || [])[r.ctx.set] : void 0;
    if (bo)
      return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_html19.Html, { h: import_app28.A.mockSets.context(bo) }),
        nghe2
      ] });
    const van = doanVan(r);
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      van ? (
        /* đang làm lại câu Đọc thì đoạn văn mở sẵn như Luyện tập (RULES.passageOpen) */
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "ws-ctx", open: lamLai && !r.au && import_app28.A.rule("passageOpen") !== false, children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("summary", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "book", s: 14 }),
            " Xem đoạn văn"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-ctx-b", children: van })
        ] })
      ) : null,
      nghe2
    ] });
  }
  var ma = (V, r, viec) => (viec ? viec + "|" : "") + V.b + "|" + r.k;
  var NutKiemTra2 = ({ ma: ma2, co, bam }) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { className: "btn btn-sm " + (co ? "b-g" : "b-x"), "data-wbtry": ma2, disabled: !co, onClick: (e) => bam(e.currentTarget), children: "Kiểm tra" });
  function LamDang({ r, V }) {
    const qx = import_app28.A.wbook.cauGoc(r), L = V.nho.lam[r.k] = V.nho.lam[r.k] || { v: null, kq: null }, s = L.s = L.s || import_app28.A.qt.fresh(qx), [lan, veCau] = (0, import_react18.useReducer)((n) => n + 1, 0), [, veNut] = (0, import_react18.useReducer)((n) => n + 1, 0), khung = (0, import_react18.useRef)(null), h = (0, import_react18.useMemo)(() => import_app28.A.qt.body(qx, s, { checked: false, qi: "" }), [qx, s, lan]);
    (0, import_react18.useEffect)(() => () => import_app28.A.qt.stop(), []);
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      "div",
      {
        className: "ws-qx",
        "data-wbq": ma(V, r),
        ref: khung,
        onClick: (e) => {
          const b = e.target.closest("button[data-qa]");
          if (!b || b.disabled || b.dataset.qi == null) return;
          const d = { ...b.dataset };
          import_app28.A.qt.click(qx, s, b.dataset, veCau);
          veCau();
          setTimeout(() => import_app28.A.qt.refocus(khung.current, d), 0);
        },
        onInput: (e) => {
          const o = e.target;
          if (o.dataset.qin == null) return;
          import_app28.A.qt.input(qx, s, o);
          veNut();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(KhungCau, { lan: 0, h, style: { display: "contents" } }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
            NutKiemTra2,
            {
              ma: ma(V, r) + "|",
              co: import_app28.A.qt.done(qx, s),
              bam: (nut) => {
                if (!import_app28.A.qt.done(qx, s)) return;
                const p2 = import_app28.A.qPts(qx, s), dung = import_app28.A.qt.grade(qx, s);
                import_app28.A.qt.stop();
                V.cham(r, { v: null, s, kq: dung, pt: !dung && p2.r > 0 && p2.n > 1 ? [p2.r, p2.n] : null }, dung, nut);
              }
            }
          )
        ]
      }
    );
  }
  function LamChu({ r, V }) {
    const o = (0, import_react18.useRef)(null), nop = (nut) => {
      const go = o.current.value;
      if (!go.trim()) return import_app28.A.toast("Gõ đáp án trước nhé.");
      const dung = import_app28.A.wbook.dungChu(r, go);
      V.cham(r, { v: null, kq: dung }, dung, nut);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-fill", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        "input",
        {
          className: "inp",
          ref: o,
          "data-wbin": r.k,
          placeholder: "Gõ lại đáp án…",
          autoComplete: "off",
          spellCheck: false,
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) nop(e.currentTarget);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { className: "btn btn-sm b-g", "data-wbtry": ma(V, r) + "|", onClick: (e) => nop(e.currentTarget), children: "Kiểm tra" })
    ] });
  }
  function LamLai({ r, V }) {
    if (import_app28.A.wbook.cauGoc(r)) return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(LamDang, { r, V });
    if (!r.opts) return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(LamChu, { r, V });
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-opts", children: r.opts.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      "button",
      {
        className: "opt",
        "data-wbtry": ma(V, r) + "|" + i,
        onClick: (e) => {
          const dung = i === r.a;
          V.cham(r, { v: i, kq: dung }, dung, e.currentTarget);
        },
        children: [
          r.letters ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "key", children: CHU[i] }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: o })
        ]
      },
      i
    )) });
  }
  var BanChon = ({ chu: chu6 }) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "ws-u", children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "x", s: 14 }),
    " Bạn chọn: ",
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("s", { children: chu6 })
  ] });
  function KetQuaLam({ L }) {
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "ws-fb " + (L.kq ? "ok" : L.pt ? "some" : "no"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: L.kq ? "check" : L.pt ? "info" : "x", s: 15 }),
      L.kq ? " Đúng rồi! Câu đã chuyển sang mục Đã xong." : L.pt ? ` ${import_app28.A.uiTx("ptNo", { dung: L.pt[0], tong: L.pt[1] })} Bạn xem lại chỗ chưa đúng nhé.` : " Chưa đúng, bạn xem giải thích bên dưới nhé."
    ] });
  }
  function DapAn({ r, L }) {
    const qx = import_app28.A.wbook.cauGoc(r), ex = r.ex ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "ws-ex", children: r.ex }) : null, dung = r.opts ? r.opts.length > 4 || r.letters ? r.opts[r.a] : `${CHU[r.a]}. ${r.opts[r.a]}` : (r.ans || [])[0];
    if (qx && L && L.s)
      return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(KetQuaLam, { L }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(KhungCau, { className: "ws-qx", lan: 0, h: import_app28.A.qt.body(qx, L.s, { checked: true, qi: "" }) }),
        ex
      ] });
    const chon = L && L.kq ? null : L && L.v != null && r.opts ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(BanChon, { chu: r.opts[L.v] }) : r.u === "" ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "ws-u", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "x", s: 14 }),
      " Bạn chưa làm"
    ] }) : r.u != null ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(BanChon, { chu: r.u }) : null;
    if (L)
      return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(KetQuaLam, { L }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-ans", children: [
          chon,
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "ws-a", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "check", s: 14 }),
            " Đáp án: ",
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: dung })
          ] })
        ] }),
        ex
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-ans", children: chon }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "ws-key", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("summary", { children: import_app28.A.uiTx("wsKey") }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "ws-a", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "check", s: 14 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: dung })
        ] }),
        ex
      ] })
    ] });
  }
  function TheCau({ r, V, mo: mo2 }) {
    const L = V.nho.lam[r.k], con = r.st === "open", lai = V.nho.tatCa && con || !!L, dangLam = lai && (!L || L.kq == null), kin = con && !dangLam && !L && !V.nho.xem[r.k];
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("details", { className: "ws-card" + (con ? "" : " done"), open: mo2 || lai, children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "ws-meta", children: [r.src_t || "", r.pt, r.sk, r.qn ? "Câu " + r.qn : "", r.ty].filter((x, i) => !i || x).join(" · ") }),
        con ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
          r.pr ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "ws-pt", children: import_app28.A.uiTx("ptBook", { dung: r.pr[0], tong: r.pr[1] }) }) : null,
          r.n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "ws-n", children: `Sai ${r.n} lần` }) : null
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "ws-done", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "check", s: 13 }),
          r.st === "got" ? " Đã hiểu" : " Đã làm lại đúng"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "ws-sq", children: r.q })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-q", children: r.q }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-ctxrow", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(KemCau, { r, lamLai: lai }) }),
      dangLam ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(LamLai, { r, V }) : kin ? r.u ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-ans", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(BanChon, { chu: r.u }) }) : null : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DapAn, { r, L }),
      kin ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { className: "btn btn-sm b-o", "data-wb": ma(V, r, "redo"), onClick: (e) => V.lamLai(r, e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "redo", s: 15 }),
          " Làm lại"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { className: "btn btn-sm b-q", "data-wb": ma(V, r, "see"), onClick: (e) => V.xemDapAn(r, e.currentTarget), children: import_app28.A.uiTx("wbSee") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
        "div",
        {
          className: "ws-acts",
          onClick: (e) => {
            if (e.target.closest('[data-wb^="ask"]')) V.hoi(r);
          },
          children: [
            dangLam ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { className: "btn btn-sm b-o", "data-wb": ma(V, r, "redo"), onClick: (e) => V.lamLai(r, e.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "redo", s: 15 }),
              " Làm lại câu này"
            ] }),
            con ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { className: "btn btn-sm b-o", "data-wb": ma(V, r, "got"), onClick: (e) => V.doi(r, "got", e.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "check", s: 15 }),
              " Đã hiểu"
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { className: "btn btn-sm b-o", "data-wb": ma(V, r, "reopen"), onClick: (e) => V.doi(r, "open", e.currentTarget), children: "Đưa lại vào danh sách" }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_html19.Html, { h: import_app28.A.askBtn(`data-wb="${import_app28.A.esc(ma(V, r, "ask"))}"`) })
          ]
        }
      )
    ] });
  }
  var docLoc = (b) => ({ src: "all", sk: "all", st: "open", ex: "all", ...JSON.parse(sessionStorage.getItem("itts-wb-" + b) || "{}") });
  function SoCauSaiDe({ b }) {
    const ve3 = (0, import_man22.useDuLieu)(), giu = (0, import_man22.useGiuCho)(), B = SO[b], kho = import_app28.A.wbook.so(b), kyThi = import_app28.A.wbook.kyThi, [luu, datLuu] = (0, import_react18.useState)(() => docLoc(b)), [nho3] = (0, import_react18.useState)(() => ({ lam: {}, xem: {}, tatCa: false })), f = { ...luu };
    const goc = Object.keys(kho).map((k) => ({ ...kho[k], k })), kys = [...new Set(goc.map(kyThi))].sort();
    if (f.ex !== "all" && (kys.length < 2 || !kys.includes(f.ex))) f.ex = "all";
    const all = goc.filter((r) => f.ex === "all" || kyThi(r) === f.ex).sort((x, y) => (x.src_o || 0) - (y.src_o || 0) || (x.o || 0) - (y.o || 0)), des = [...new Map(all.map((r) => [r.src, r.src_t || ""])).entries()];
    if (f.src !== "all" && !des.some((s) => s[0] === f.src)) f.src = "all";
    const trongDe = all.filter((r) => f.src === "all" || r.src === f.src), con = trongDe.filter((r) => r.st === "open"), pool = f.st === "done" ? trongDe.filter((r) => r.st !== "open") : con, sks = [...new Set(pool.map((r) => r.sk).filter((x) => !!x))];
    if (f.sk !== "all" && !sks.includes(f.sk)) f.sk = "all";
    const hien = pool.filter((r) => f.sk === "all" || r.sk === f.sk), loc = [f.ex, f.src, f.st, f.sk].join("|"), PW = import_app28.A.pager("wb-" + b, hien, { key: loc });
    const dat = (o) => {
      const moi = { ...f, ...o };
      sessionStorage.setItem("itts-wb-" + b, JSON.stringify(moi));
      datLuu(moi);
    };
    const sua = (r, o) => {
      Object.assign(kho[r.k], o);
      import_app28.A.store.save();
    };
    const V = {
      b,
      nho: nho3,
      cham(r, L, dung, nut) {
        const dang = !!L.s;
        import_app28.A.tieng(dung ? "ok" : L.pt ? "some" : "no");
        nho3.lam[r.k] = L;
        if (dung) {
          if (dang) delete kho[r.k].pr;
          else import_app28.A.toast(import_app28.A.uiTx("wbOk"), "ok");
          sua(r, { st: "fixed", t: Date.now() });
        } else {
          if (dang && !L.pt) delete kho[r.k].pr;
          sua(r, {
            n: (r.n || 1) + 1,
            ...dang ? { u: import_app28.A.qt.userText(import_app28.A.wbook.cauGoc(r), L.s) } : r.opts ? { u: r.opts[L.v] } : {},
            ...L.pt ? { pr: L.pt } : {}
          });
        }
        giu(nut, ve3);
      },
      lamLai(r, nut) {
        nho3.lam[r.k] = { v: null, kq: null };
        giu(nut, ve3);
      },
      xemDapAn(r, nut) {
        nho3.xem[r.k] = 1;
        giu(nut, ve3);
      },
      doi(r, st, nut) {
        delete nho3.lam[r.k];
        sua(r, { st, t: Date.now() });
        if (st === "got") import_app28.A.toast("Đã chuyển sang mục Đã xong");
        giu(nut, ve3);
      },
      hoi(r) {
        import_app28.A.mentorAsk({
          where: `${r.src_t || "Sổ câu sai"}${r.qn ? " · Câu " + r.qn : ""}`,
          part: r.src_t,
          q: r.q,
          mine: r.u || "",
          right: (r.opts ? r.opts[r.a] : (r.ans || [])[0]) || ""
        });
      }
    };
    const Nut = (k, v, ten, n) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { className: "ws-chip", "data-wbf": `${k}|${v}`, "aria-pressed": f[k] === v, onClick: (e) => giu(e.currentTarget, () => dat(k === "sk" ? { sk: v } : { [k]: v, sk: "all" })), children: [
      ten,
      n != null ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { children: n })
      ] }) : null
    ] }, v);
    const conSai = (ky) => goc.filter((r) => r.st === "open" && (!ky || kyThi(r) === ky)).length;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "stack ws-page", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        import_chung27.DauTrang,
        {
          mood: "think",
          tren: B.ten,
          ten: "Sổ câu sai",
          phu: `Câu sai khi ${B.phu}, kèm đáp án và giải thích. Làm lại đúng thì câu đó chuyển sang Đã xong.`,
          ben: con.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
            "button",
            {
              className: "btn b-r",
              "data-wb": `fix|${b}|`,
              onClick: (e) => giu(e.currentTarget, () => {
                nho3.tatCa = !nho3.tatCa;
                nho3.lam = {};
                dat({ st: "open" });
              }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Icon, { ve: "redo", s: 16 }),
                nho3.tatCa ? " Thôi làm lại " : " Làm lại câu sai ",
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { className: "ws-badge", children: con.length })
              ]
            }
          ) : null
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_html19.Html, { h: import_app28.A.wrongTabs(b) }),
      !goc.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung27.Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { children: `Chưa có câu sai nào. ${B.cach}, câu sai sẽ tự được lưu vào đây.` }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("a", { className: "btn b-o", href: B.ve, children: "Về " + B.ten })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        kys.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-f", children: [
          Nut("ex", "all", "Mọi kỳ thi", conSai()),
          kys.map((k) => Nut("ex", k, k, conSai(k)))
        ] }) : null,
        des.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-f", children: [
          Nut("src", "all", b === "p" ? "Mọi bài" : "Mọi đề"),
          des.map((s) => Nut("src", s[0], s[1]))
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-f", children: [
            Nut("st", "open", "Còn sai", con.length),
            Nut("st", "done", "Đã xong", trongDe.length - con.length)
          ] }),
          sks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "ws-f", children: [
            Nut("sk", "all", "Tất cả", pool.length),
            sks.map((s) => Nut("sk", s, s, pool.filter((r) => r.sk === s).length))
          ] }) : null,
          hien.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "ws-list", "data-pgl": "wb-" + b, children: PW.rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(TheCau, { r, V, mo: i === 0 }, r.k)) }, loc + nho3.tatCa),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_html19.Html, { h: PW.html })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "ws-none", children: f.st === "open" ? "Không còn câu sai nào ở mục này. Giỏi lắm!" : "Chưa có câu nào ở mục này." }),
          f.st === "open" && hien.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "ws-foot", children: "Khi bạn bấm “Đã hiểu” hoặc làm lại đúng, câu đó sẽ chuyển sang mục Đã xong." }) : null
        ] })
      ] })
    ] });
  }
  (0, import_man22.dangKy)("wbook", (b0) => {
    const b = b0 === "m" ? "m" : "p", B = SO[b];
    return { title: "Sổ câu sai", crumb: [B.ve, B.ten], edit: () => B.edit, path: () => B.url(), than: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(SoCauSaiDe, { b }) };
  });

  // man/thi-thu/ThiThu.tsx
  var import_react19 = __toESM(require_react());
  var import_app29 = __toESM(require_app());
  var import_chung28 = __toESM(require_chung());
  var import_html20 = __toESM(require_html());
  var import_man23 = __toESM(require_man());
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var t3 = import_app29.A.uiTx;
  var phan = (T2) => T2.secs || import_app29.A.mockSecs();
  var phut = (T2) => phan(T2).reduce((n, x) => n + (x.mins || 0), 0);
  var dangO = (T2) => {
    const D = import_app29.A.mockDraft(T2.id);
    return D && D.sec >= 0 && D.sec < phan(T2).length ? D.sec : -1;
  };
  var soCau = (T2) => T2.secs.reduce((n, S) => n + S.parts.reduce((m, P) => m + (P.sets || []).reduce((k, s) => k + (s.qs || []).length, 0), 0), 0);
  function CauTrucDe({ ky }) {
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("details", { className: "card mk-fmt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: ky === "APTIS" ? t3("mkFmtRut") : (0, import_app29.chu)("guestFmt", "Cấu trúc đề") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "card", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("table", { className: "format", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("tr", { children: ["Kỹ năng", "Thời gian", "Số phần / câu", "Nội dung"].map((x) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: x }, x)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("tbody", { children: (import_app29.A.examFormat(ky) || []).map((f) => {
          const m = import_app29.A.skMeta(f.skill);
          return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "row", style: { justifyContent: "flex-start", gap: 8, flexWrap: "nowrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "ico", style: { width: 32, height: 32, borderRadius: 9, background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_chung28.Icon, { ve: m.icon, s: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: m.name })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { "data-l": "Thời gian", children: f.time }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { "data-l": "Số phần / câu", children: f.parts }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { "data-l": "Nội dung", children: f.what })
          ] }, f.skill);
        }) })
      ] }) }) })
    ] });
  }
  function ThiThu({ kyDau }) {
    (0, import_man23.useDuLieu)();
    const giu = (0, import_man23.useGiuCho)(), [ky0, datKy] = (0, import_react19.useState)(kyDau), KY = import_app29.A.testExams(import_app29.A.MOCKS), ky = KY.includes(ky0) ? ky0 : KY[0] || "VSTEP", ds = import_app29.A.MOCKS.filter((T2) => import_app29.A.examOf(T2) === ky), G = import_app29.A.testGroups(ds, ky);
    const lam = G.flatMap((g) => g.list).filter((T2) => import_app29.A.guestCan("m", T2.id)), moi = lam.find((T2) => dangO(T2) >= 0) || lam.find((T2) => diemCao(T2.id, true) < 0) || lam[0], dang = !!moi && dangO(moi) >= 0;
    const the = (T2) => {
      const o = dangO(T2), b = diemCao(T2.id, true), khoa = !import_app29.A.guestCan("m", T2.id) && !import_app29.A.testDone("m", T2.id);
      return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        TheDe,
        {
          id: T2.id,
          ky,
          khoa,
          cls: "mock-card",
          tour: "mock-card",
          hinh: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "ico mk-no", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_chung28.Icon, { ve: "timer", s: 18 }) }),
          loai: import_app29.A.testKinds(phan(T2).map((x) => x.k)),
          dang: o >= 0,
          tt: o >= 0 ? t3("tcGoing") : import_app29.A.testBest(b),
          ten: T2.title,
          ta: T2.theme ? t3("tcTheme", { chude: T2.theme }) : "",
          so: [
            T2.secs ? t3("tcMins", { phut: phut(T2) }) : t3("tcFull"),
            !T2.secs ? t3("tcLv") : ky === "TOEIC" ? t3("tcQs", { n: soCau(T2) }) : "",
            o >= 0 && import_app29.A.testBest(b)
          ],
          chan: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "btn btn-sm " + (o >= 0 ? "b-r" : "b-o"), href: import_app29.A.url.mock(T2.id), children: o >= 0 ? t3("tcGo", { phan: import_app29.A.skMeta(phan(T2)[o].k).name }) : t3(b >= 0 ? "tcAgain" : "tcMock") })
        },
        T2.id
      );
    };
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        ChonKyThi,
        {
          ds: KY,
          ky,
          de: import_app29.A.MOCKS,
          chon: (e, nut) => giu(nut, () => {
            import_app29.A.pickExam(e);
            datKy(e);
          })
        }
      ),
      moi ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        import_chung28.MoDau,
        {
          mood: "think",
          tren: t3(dang ? "hzTestGo" : "hzTestK"),
          ten: moi.title,
          phu: [import_app29.A.testKinds(phan(moi).map((x) => x.k)), moi.secs ? t3("tcMins", { phut: phut(moi) }) : t3("tcFull")].join(" · "),
          nut: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("a", { className: "btn b-r", href: import_app29.A.url.mock(moi.id), children: [
            t3(dang ? "mixGo" : "tcMock") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_chung28.Icon, { ve: "next", s: 18 })
          ] })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_chung28.DauTrang, { ten: `Thi thử ${ky}`, phu: ds.length ? void 0 : (0, import_app29.chu)("fmtNoteToeic", "") }),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html20.Html, { h: import_app29.A.testNote(ky) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(CauTrucDe, { ky }, ky),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "row c-tabs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h3", { className: "sec-h", children: "Chọn đề" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(NutSoSai, { loai: "m", ky, tour: "wrongbook" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "grp-flow" + (G.every((g) => g.list.length < 2) ? " g1" : ""), children: G.map((g) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(NhomDe, { loai: "m", ky, ten: g.title, phu: g.sub, ds: g.list, the }, g.id)) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "muted mk-note", children: ky === "TOEIC" ? t3("mkNoteToeic") : ky === "APTIS" ? "Đề thi thử do The Tutors tự soạn theo dạng đề APTIS General của Hội đồng Anh, không phải đề thi chính thức. Kết quả chỉ mang tính tham khảo." : "Đề thi thử do The Tutors tự soạn theo định dạng đề VSTEP bậc 3-5 của Bộ GD&ĐT (Quyết định 729/QĐ-BGDĐT) và dạng đề A2, không phải đề thi chính thức. Điểm chỉ mang tính tham khảo." })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html20.Html, { h: import_app29.A.testEmpty(ky, "thi thử") })
    ] });
  }
  (0, import_man23.dangKy)("mocks", () => ({ title: "Thi thử", edit: () => "#/soan/thi-thu", than: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(ThiThu, { kyDau: import_app29.A.pickExam() }) }));

  // man/thi-thu/Thi.tsx
  var import_app36 = __toESM(require_app());
  var import_man24 = __toESM(require_man());

  // man/thi-thu/mayNhieuPhan.ts
  var import_app30 = __toESM(require_app());
  var TEN = { core: "Core", reading: "Đọc", listening: "Nghe", writing: "Viết", speaking: "Nói" };
  var cong = (L, f) => L.reduce((t4, x) => t4 + f(x), 0);
  var soY = (q) => q.w || 1;
  var soCau2 = (q) => q.m && q.m > +q.n ? q.n + "–" + q.m : String(q.n);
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
        if (thieu.length) this.hoi(import_app30.A.hoiTrong(thieu, import_app30.A.uiTx("lsTrongNop")));
        else if (!S.qs.length) this.hoi(import_app30.A.hoiNop(TEN[S.k], []));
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
          import_app30.A.tts.stop();
          this.dangNghe = null;
        } else if (this.daNop || this.conNghe(g).con > 0) {
          import_app30.A.tts.stop();
          this.nghe1(g);
        }
        this.ve();
      });
      const SX = this.SX = import_app30.A.mockBuild(T2);
      this.KEY = "itts-mock-" + T2.id;
      this.luotNghe = (SX.find((s) => s.k === "listening") || {}).plays || 2;
      const ky = import_app30.A.examOf(T2);
      this.nhanDe = ky === "TOEIC" ? "TOEIC" : (ky === "APTIS" ? "APTIS " : "") + (T2.level || "A2");
      this.coCau = SX.map((x2, i) => i).filter((i) => SX[i].qs.length);
      const D = import_app30.A.mockDraft(T2.id, SX.length);
      this.D = D && Array.isArray(D.ans) ? D : this.moi();
      this.D.fl = this.D.fl || {};
      const x = import_app30.A.PV && import_app30.A.PV.mock;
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
      import_app30.A.ghi.stop();
      if (this.run) this.run();
      this.run = null;
      import_app30.A.mockSets.clear(this.au);
      import_app30.A.tts.stop();
      this.dangNghe = null;
      this.thoiNoi();
      import_app30.A.qt.stop();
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
      if (q.kind === "qt") return !!v && import_app30.A.qt.grade(q.Q, v);
      if (v == null || v === "") return false;
      return q.kind === "fl" ? import_app30.A.mockFill(v, q.ans) : v === q.a;
    }
    /* số ý đúng, số ý đã trả lời của một câu */
    duoc(si, q) {
      const v = this.tra(si, q);
      return q.kind === "qt" ? import_app30.A.qt.raw(q.Q, v || null).r : this.dung1(q, v) ? soY(q) : 0;
    }
    daLam(si, q) {
      const v = this.tra(si, q);
      return q.kind === "qt" ? import_app30.A.qt.filled(q.Q, v) : v != null && v !== "" ? 1 : 0;
    }
    tong(si) {
      return cong(this.SX[si].qs, soY);
    }
    diem(si) {
      return cong(this.SX[si].qs, (q) => this.duoc(si, q));
    }
    soLam(si, L = this.SX[si].qs) {
      return cong(L, (q) => this.daLam(si, q));
    }
    caDe() {
      const { coCau } = this;
      return { ok: cong(coCau, (i) => this.diem(i)), all: cong(coCau, (i) => this.tong(i)), lam: cong(coCau, (i) => this.soLam(i)) };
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
      if (!D.clk[s]) D.clk[s] = import_app30.A.clk.make(D.left[s]);
      else if (import_app30.A.clk.resume(D.clk[s])) import_app30.A.clk.warn(this.KEY);
      D.left[s] = import_app30.A.clk.secs(D.clk[s]);
      this.luu();
      const het = () => {
        D.left[s] = 0;
        import_app30.A.toast("Hết giờ phần " + TEN[this.SX[s].k] + ", bài đã được nộp.");
        dongHoiNop();
        this.sangPhan();
      };
      if (D.left[s] <= 0) return het();
      this.nhip();
      this.run = import_app30.A.clk.run(D.clk[s], {
        save: this.luu,
        end: het,
        flag: () => import_app30.A.clk.warn(this.KEY),
        tick: (L) => {
          D.left[s] = L;
          this.nhip();
        }
      });
    }
    veDau() {
      this.ve();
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
      const { D, T: T2 } = this, S = import_app30.A.store, { ok, all, lam } = this.caDe(), tong = all || 1;
      D.rev = 0;
      S.addTest({
        id: T2.id,
        title: `Thi thử ${this.nhanDe} · ${T2.title} (${this.tenCham()})`,
        skill: "mock",
        score10: Math.round(ok / tong * 20) / 2,
        ...lam * 2 < tong ? { phan: 1 } : {},
        flags: import_app30.A.clk.sum(D.clk)
      });
      if (D.ans.some((x) => x && Object.keys(x).length) || D.wb.concat(D.wt).some((x) => x && x.trim())) S.markDay();
      this.ghiCauSai();
    }
    /* Sổ câu sai của Thi thử: ghi từng câu chấm tự động đã làm (câu để trống không vào sổ, cùng luật với buổi học, đề luyện) */
    ghiCauSai() {
      const { T: T2, D } = this, W = import_app30.A.wbook;
      if (!W) return;
      this.SX.forEach(
        (S, si) => S.parts.forEach(
          (P, pi) => P.items.forEach((q) => {
            if (!this.daLam(si, q)) return;
            const v = D.ans[si][q.n], base = {
              src: T2.id,
              src_t: T2.title,
              src_o: import_app30.A.MOCKS.indexOf(T2),
              sk: TEN[S.k],
              qn: soCau2(q),
              ty: P.title,
              o: si * 100 + +q.n,
              ex: q.ex,
              ctx: { k: "a2", id: T2.id, si, pi, set: q.set },
              au: S.k === "listening" ? q.audio || P.audio || null : null
            };
            W.note("m", `${T2.id}:${S.k[0].toUpperCase()}${q.n}`, this.dung1(q, v), () => {
              if (q.kind === "qt") return { ...import_app30.A.wbSnap(q.Q, v), ...base };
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
      import_app30.A.qt.stop();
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
    vietCau(i, t4) {
      this.D.wb[i] = t4;
      this.luu();
      this.ve();
    }
    vietBai(i, t4) {
      this.D.wt[i] = t4;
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
      import_app30.A.mockSets.clear(au);
      const xong = () => {
        this.dangNghe = null;
        const hong = import_app30.A.tts.failed;
        if (hong && D.played[g] > 0 && nua2 == null) D.played[g]--;
        if (!hong || nua2 == null) delete cut[g];
        this.luu();
        this.ve();
        if (hong || !this.dangThi(at)) return;
        import_app30.A.mockSets.ended(au, this.SX[at].parts, g, D.played, this.luotNghe, (pi, s) => {
          if (!this.dangThi(at)) return;
          const doi = pi !== D.tab;
          D.tab = pi;
          this.nghe1(s.g);
          if (doi) this.veDau();
          else this.ve();
          const el2 = this.goc.querySelector(`[data-set="${s.g}"]`);
          if (el2) el2.scrollIntoView({ block: "center", behavior: import_app30.A.calm && import_app30.A.calm() ? "auto" : "smooth" });
        });
      };
      if (!import_app30.A.tts.play(this.loi(g), xong, import_app30.A.tts.EXAM)) return import_app30.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
      this.dangNghe = g;
      if (nua2 == null) D.played[g] = (D.played[g] || 0) + 1;
      const el = import_app30.A.tts._a;
      if (el && !this.daNop) {
        cut[g] = nua2 || 0;
        if (nua2) el.currentTime = nua2;
        el.ontimeupdate = () => {
          if (this.dangNghe !== g || !(g in cut) || el.currentTime - cut[g] <= 0.5) return;
          cut[g] = Math.floor(el.currentTime * 10) / 10;
          this.luu();
        };
      }
      this.luu();
    }
    dangThi(at) {
      return !!this.goc && !this.daNop && this.D.sec === at;
    }
    tuPhat(bat) {
      this.au.off = !bat;
      if (!bat) import_app30.A.mockSets.clear(this.au);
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
      if (phase === "speak") import_app30.A.ghi.start(this.gk(id));
      else import_app30.A.ghi.stop();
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
      import_app30.A.ghi.stop(() => this.goc && this.ve());
      this.ve();
    }
    /* ---------- Mảnh dùng chung còn là chuỗi HTML: thanh số câu, câu hỏi của qt.js ---------- */
    cauQT(o) {
      const k = o.closest("[data-mq]"), si = this.D.sec;
      if (!k || this.daNop || si < 0) return null;
      const ma2 = k.dataset.mq;
      for (const P of this.SX[si].parts) {
        const q = P.list.find((x) => String(x.n) === ma2);
        if (q) return { ma: ma2, Q: q.Q, v: this.D.ans[si][ma2] = this.D.ans[si][ma2] || import_app30.A.qt.fresh(q.Q) };
      }
      return null;
    }
    bam(b) {
      const d = b.dataset;
      if (d.go != null) {
        if (+d.go !== this.D.tab) import_app30.A.qt.stop();
        this.D.tab = +d.go;
        this.luu();
        this.ve();
        return import_app30.A.rl.jump(this.goc.querySelector(".a2-sec"), d.gon);
      }
      if (d.qa == null || d.qi == null) return;
      const x = this.cauQT(b);
      if (!x) return;
      const dd = Object.assign({}, d), si = this.D.sec;
      if (d.qa === "rrec") this.dangNghe = null;
      import_app30.A.qt.click(x.Q, x.v, d, () => {
        if (!this.dangThi(si)) return;
        this.luu();
        this.ve();
      });
      this.luu();
      this.ve();
      import_app30.A.qt.refocus(this.goc.querySelector(`[data-mq="${x.ma}"]`), dd);
    }
    goChu(o) {
      if (!o.dataset || o.dataset.qin == null) return;
      const x = this.cauQT(o);
      if (!x) return;
      import_app30.A.qt.input(x.Q, x.v, o);
      this.luu();
      if (o.tagName !== "SELECT") return this.nhip("go");
      const qb = o.dataset.qb;
      this.ve();
      const f = this.goc.querySelector(`[data-mq="${x.ma}"] select[data-qb="${qb}"]`);
      if (f) f.focus({ preventScroll: true });
    }
  };

  // man/thi-thu/mayVstep.ts
  var import_app31 = __toESM(require_app());
  var nua = (x) => Math.round(x * 2) / 2;
  var demDung2 = (I, p2) => I.filter((q, i) => p2[i] === q.a).length;
  var MayVstep = class extends May {
    constructor(T2) {
      super();
      __publicField(this, "T", T2);
      __publicField(this, "LI");
      __publicField(this, "RI");
      __publicField(this, "S", import_app31.A.mockSecs());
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
            import_app31.A.hoiNop(
              "Viết",
              T2.W.map((w, i) => ({ w, n: import_app31.A.words(D.texts[i]) })).filter((x) => x.n < x.w.min).map((x) => import_app31.A.uiTx("nopViet", { ten: x.w.task, n: x.n, min: x.w.min }))
            )
          );
        const p2 = D.sec ? D.pR : D.pL, trong = (D.sec ? this.RI : this.LI).map((q, i) => i in p2 ? 0 : i + 1).filter(Boolean);
        if (trong.length) this.hoi(import_app31.A.hoiTrong(trong, import_app31.A.uiTx("lsTrongNop")));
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
          import_app31.A.ghi.stop();
          this.thoiNoi();
          D.st++;
          this.luu();
          return this.ve();
        }
        const con = S.filter((x, i) => !(D.noi || {})[i]).length;
        if (this.sp && this.sp.phase === "speak") this.noi();
        this.hoi(import_app31.A.hoiNop("Nói", con ? [import_app31.A.uiTx("nopNoi", { n: con })] : []));
      });
      this.LI = import_app31.A.mockItems.L(T2);
      this.RI = import_app31.A.mockItems.R(T2);
      this.KL = "m:" + T2.id + ":l";
      this.KEY = "itts-mock-" + T2.id;
      const D = import_app31.A.mockDraft(T2.id) || this.moi();
      D.tm = D.tm || this.moi().tm;
      D.fl = D.fl || {};
      this.D = D;
      const x = import_app31.A.PV && import_app31.A.PV.mock;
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
        tm: { L: import_app31.A.tm.blank(), R: import_app31.A.tm.blank(), tab: { R: [0, 0, 0, 0], W: [0, 0] }, mk: 0 }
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
      const e = this.daDung(s), B = D.tm.tab[s === 1 ? "R" : "W"], t4 = D.tab || 0;
      B[t4] = (B[t4] || 0) + Math.max(0, e - (D.tm.mk || 0));
      D.tm.mk = e;
      if (s === 1) import_app31.A.tm.mark(D.tm.R, e);
    }
    dung() {
      import_app31.A.ghi.stop();
      if (this.run) this.run();
      this.run = null;
      import_app31.A.tts.stop();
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
      if (!D.clk[s]) D.clk[s] = import_app31.A.clk.make(D.left[s]);
      else if (import_app31.A.clk.resume(D.clk[s])) import_app31.A.clk.warn(this.KEY);
      D.left[s] = import_app31.A.clk.secs(D.clk[s]);
      this.luu();
      const het = () => {
        D.left[s] = 0;
        import_app31.A.toast("Hết giờ phần " + this.S[s].name + ", bài đã được nộp.");
        dongHoiNop();
        this.sangPhan();
      };
      if (D.left[s] <= 0) return het();
      this.nhip();
      this.run = import_app31.A.clk.run(D.clk[s], {
        save: this.luu,
        end: het,
        flag: () => import_app31.A.clk.warn(this.KEY),
        tick: (L) => {
          D.left[s] = L;
          this.nhip();
        }
      });
    }
    veDau() {
      this.ve();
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
      const { D, T: T2, LI, RI } = this, S = import_app31.A.store, lam = this.soLam();
      D.at = (/* @__PURE__ */ new Date()).toISOString();
      D.rev = "L";
      S.addTest({
        id: T2.id,
        title: "Thi thử · " + T2.title + " (Nghe + Đọc)",
        skill: "mock",
        att: D.at,
        score10: nua((this.diemL() + this.diemR()) / 2),
        ...lam * 2 < LI.length + RI.length ? { phan: 1 } : {},
        flags: import_app31.A.clk.sum(D.clk)
      });
      if (lam) S.markDay();
      if (!import_app31.A.wbook) return;
      const W = import_app31.A.wbook, base = { src: T2.id, src_t: T2.title, src_o: import_app31.A.MOCKS.indexOf(T2) };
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
      const t4 = import_app31.A.store.get().tests.find((x) => x.id === T2.id && x.att && x.att === D.at), all = this.diemTong();
      if (t4) {
        t4.score10 = all != null ? all : nua((this.diemL() + this.diemR()) / 2);
        t4.title = "Thi thử · " + T2.title + (all != null ? "" : " (Nghe + Đọc)");
      }
      this.luu();
      this.ve();
    }
    /* ---------- Làm bài ---------- */
    chon(k, i, v) {
      const { D } = this, s = k === "L" ? 0 : 1, p2 = k === "L" ? D.pL : D.pR;
      if (D.sec !== s) return;
      import_app31.A.tm.pick(D.tm[k], i, v, p2[i], this.daDung(s));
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
    viet(t4) {
      this.D.texts[this.D.tab || 0] = t4;
      this.luu();
      this.ve();
    }
    /* Lời thoại của một đoạn nghe: "p1-<câu>", "p2-<bài>", "p3-<bài>" */
    loi(g) {
      const [p2, i] = g.split("-"), L = this.T.L;
      return p2 === "p1" ? L.p1[+i][0] : (p2 === "p2" ? L.p2 : L.p3)[+i].audio;
    }
    phat(g) {
      const { D } = this;
      if (this.dangNghe === g) {
        import_app31.A.tts.stop();
        this.dangNghe = null;
      } else if (!D.played[g] || this.daNop) {
        import_app31.A.tts.stop();
        const xong = () => {
          this.dangNghe = null;
          if (import_app31.A.tts.failed && !this.daNop) {
            delete D.played[g];
            this.luu();
          }
          this.ve();
        };
        if (import_app31.A.tts.play(this.loi(g), xong, import_app31.A.tts.EXAM)) {
          this.dangNghe = g;
          D.played[g] = 1;
          this.luu();
        } else import_app31.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
      }
      this.ve();
    }
    luot(phase, giay) {
      const { D } = this;
      this.thoiNoi();
      if (phase === "speak") {
        (D.noi = D.noi || {})[D.st] = 1;
        this.luu();
        import_app31.A.ghi.start(this.gk(D.st));
      } else import_app31.A.ghi.stop();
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
      import_app31.A.ghi.stop(() => this.goc && this.ve());
      this.ve();
    }
    /* Thanh số câu (A.rl.nav): tới đúng phần chứa câu đó */
    bam(b) {
      const d = b.dataset, { D } = this;
      if (d.lgo != null) {
        D.tab = this.LI[+d.lgo].part - 1;
        this.ve();
        const e = this.goc.querySelector(`[data-l^="${d.lgo}:"]`);
        if (e) e.closest(".eq, .mk-sub").scrollIntoView({ block: "center" });
      } else if (d.rgo != null) {
        const p2 = this.RI[+d.rgo].pass;
        if (p2 !== (D.tab || 0)) this.tinhGio();
        D.tab = p2;
        this.ve();
        const e = document.getElementById("rq" + d.rgo);
        if (e) e.scrollIntoView({ block: "center" });
      }
    }
  };

  // man/thi-thu/ThiNhieuPhan.tsx
  var import_app34 = __toESM(require_app());
  var import_chung31 = __toESM(require_chung());
  var import_html23 = __toESM(require_html());

  // man/thi-thu/BoCau.tsx
  var import_app33 = __toESM(require_app());
  var import_html22 = __toESM(require_html());

  // man/thi-thu/chung.tsx
  var import_app32 = __toESM(require_app());
  var import_chung29 = __toESM(require_chung());
  var import_html21 = __toESM(require_html());
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  function ThanhThi({
    M,
    T: T2,
    tren,
    ten,
    nay,
    cachLam,
    con,
    giua
  }) {
    const xong = nay >= ten.length, dang = nay >= 0 && !xong;
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
      ThanhDe,
      {
        ve: "#/thi-thu",
        nhan: xong ? "Về danh sách đề" : "Thoát (bài làm được giữ lại)",
        chan: dang ? "Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp." : void 0,
        chanTen: "Bạn đang thi, thoát ra?",
        tren,
        ten: T2.title,
        baoLoi: { where: T2.title, key: "MOCKS", path: [import_app32.A.MOCKS.indexOf(T2)], ask: true },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(BuocThi, { ten, nay }),
          dang && cachLam && import_app32.A.hintBtn ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html21.Html, { h: import_app32.A.hintBtn(cachLam) }) : null,
          dang && con ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(GioLam, { M, con, thap: 120 }) : xong ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "tag t-grn", children: "Đã nộp bài" }) : giua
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
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "exam", style: cot(760), children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "card pad stack mk-intro", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Be, { mood: "happy", s: 88 }),
      nhan ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "tag t-grn", children: nhan }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { children: T2.title }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", children: phu }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "mk-rows", children: phan2.map((x, i) => {
        const m = import_app32.A.skMeta(x.k);
        return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: m.icon, s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: `${i + 1}. ${m.name}` }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: x.chu })
        ] }, i);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "eyebrow", children: "Lưu ý khi thi" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ul", { className: "mk-ul", children: luuY.map((x) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("li", { children: x }, x)) }),
      import_app32.A.examHow ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("details", { className: "mk-how", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("summary", { children: import_app32.A.uiTx("mkHow") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html21.Html, { h: import_app32.A.examHow(T2) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "row clk-acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn b-o", href: "#/thi-thu", children: "Hủy" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-r", "data-act": "start", onClick: batDau, children: "Bắt đầu thi" })
      ] })
    ] }) });
  }
  function ODiem({ k, so: so2, children }) {
    const m = import_app32.A.skMeta(k);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "mk-sc", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: m.icon, s: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("small", { children: m.name }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: so2 }),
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
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "mk-tr-audio", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ONghe, { ma: g, dang, nhan: `${dang ? "Dừng" : "Nghe lại"} ${ten}`, ten, bam: () => phat(g), children: dang ? "Đang phát…" : "Nghe lại không giới hạn" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("details", { className: "mk-tr", open: mo2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("summary", { children: `Xem lời thoại · ${ten}` }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "transcript" + (cls ? " " + cls : ""), children })
      ] })
    ] });
  }
  var LoiGiai = ({ dung, dap, ex, trong }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html21.Html, { h: import_app32.A.rl.explain(dung, dap, ex, trong) });
  var VaoSoSai = ({ id, chu: chu6 }) => import_app32.A.wbook && import_app32.A.wbook.count("m", id) ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "ws-res", children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html21.Html, { h: import_app32.A.wbook.link("m", id) }),
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "muted", children: chu6 })
  ] }) : null;
  var HangTab = ({ kieu: kieu4, ds, nay, mo: mo2 }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "mk-tabs", children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { ...{ ["data-" + kieu4]: x.ma }, "aria-pressed": x.ma === nay, onClick: () => mo2(x.ma), children: x.ten }, x.ma)) });

  // man/thi-thu/BoCau.tsx
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  var soBo = (s) => s.items.length > 1 ? `${s.items[0].n}–${s.items[s.items.length - 1].n}` : String(s.items[0].n);
  var coNghe = (s) => !!(s.audio || s.tr);
  function NgheBo({ M, s }) {
    const ten = import_app33.A.uiTx(s.items.length > 1 ? "tsNghe2" : "tsNghe", { cau: soBo(s) }), dang = M.dangNghe === s.g;
    if (M.daNop)
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(NgheLai, { g: s.g, dang, ten, cls: "ts-tr", phat: M.phat, children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_html22.Html, { h: import_app33.A.mockSets.lines(s.tr) }) });
    const { nua: nua2, con } = M.conNghe(s.g);
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(ONghe, { ma: s.g, dang, hinh: dang ? "volume" : void 0, khoa: con <= 0 || dang, nhan: ten, ten, bam: () => M.phat(s.g), children: dang ? "Đang phát…" : nua2 ? import_app33.A.uiTx("tsCut") : con > 0 ? import_app33.A.uiTx("tsPlay", { n: con }) : import_app33.A.uiTx("tsHeard") });
  }
  function Chon2({ M, si, q }) {
    const v = M.tra(si, q), done = M.daNop, hien = done || !q.heard;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "opts a2-opts" + (hien ? q.opts.length === 4 ? " ts-4" : "" : " ts-abc"), children: q.opts.map((o, k) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
        "button",
        {
          className: "opt " + (done ? k === q.a ? "good" : v === k ? "bad" : "" : v === k ? "sel" : ""),
          "data-a": `${q.n}:${k}`,
          disabled: done,
          "aria-pressed": done ? void 0 : v === k,
          "aria-label": hien ? void 0 : `Câu ${q.n}, đáp án ${"ABCD"[k]}`,
          onClick: () => M.chon(q, k),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "key", children: "ABCD"[k] }),
            hien ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: o }) : null
          ]
        },
        k
      )) }),
      done ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(LoiGiai, { dung: v === q.a, dap: "ABCD"[q.a], ex: q.ex, trong: v == null }) : null
    ] });
  }
  function BaiDoc2({ M, si, s }) {
    const doan = (t4) => t4.split(/\(\((\d+)\)\)/).map((x, i) => {
      if (!(i % 2)) return x;
      const q = s.items[+x - 1];
      if (!q) return `((${x}))`;
      const v = M.tra(si, q), o = v != null ? q.opts[v] : M.daNop ? q.opts[q.a] : "";
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("mark", { className: "a2-gap" + (v != null ? " on" : ""), children: `(${q.n}) ${o || "______"}` }, i);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ts-docs", children: s.docs.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "card pad ts-doc", children: [
      d.h ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { className: "ts-doc-h", children: d.h }) : null,
      (d.text || []).map((p2, j) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { children: doan(p2) }, j))
    ] }, i)) });
  }
  function MotBo({ M, si, s }) {
    const cau = (q) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DauCau2, { M, si, q, chu: q.q }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Chon2, { M, si, q })
    ] }), ruot = /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      coNghe(s) ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(NgheBo, { M, s }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_html22.Html, { h: import_app33.A.mockSets.hinh(s) }),
      s.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ts-q" + (q.heard && !M.daNop ? " ts-h" : ""), ...theCau(q.n), children: cau(q) }, q.n))
    ] });
    if (s.docs)
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "ts-read", "data-set": s.g, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h3", { className: "sec-h ts-rh", children: import_app33.A.uiTx(s.items.length > 1 ? "tsCau2" : "tsCau", { cau: soBo(s) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ts-two", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(BaiDoc2, { M, si, s }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "card eq ts-set", children: ruot })
        ] })
      ] });
    if (s.items.length > 4)
      return s.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("article", { className: "card eq a2-q" + import_app33.A.rl.cur(khoaDoc(M, si), q.n), ...theCau(q.n), children: cau(q) }, q.n));
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("article", { className: "card eq ts-set", "data-set": s.g, children: ruot });
  }
  function ChoPhat({ M }) {
    useNhip(M);
    const { au } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ts-next", id: "ts-next", children: au.t ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { role: "status", children: import_app33.A.uiTx("tsWait", { cau: au.name, giay: au.left }) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { className: "btn btn-sm b-o", "data-tsact": "now", onClick: () => au.go && au.go(), children: import_app33.A.uiTx("tsNow") }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        "button",
        {
          className: "btn btn-sm b-o",
          "data-tsact": "hold",
          onClick: () => {
            import_app33.A.mockSets.clear(au);
            M.nhip();
          },
          children: import_app33.A.uiTx("tsHold")
        }
      )
    ] }) : null });
  }
  function BoCau({ M, si, P }) {
    const L = P._sets;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      !M.daNop && L.some(coNghe) ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "card pad ts-auto", id: "ts-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: "ts-sw", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { type: "checkbox", "data-tsauto": "", checked: !M.au.off, onChange: (e) => M.tuPhat(e.target.checked) }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: import_app33.A.uiTx("tsAuto") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(ChoPhat, { M })
      ] }) : null,
      L.map((s) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MotBo, { M, si, s }, s.g))
    ] });
  }

  // man/thi-thu/ThiNhieuPhan.tsx
  var import_jsx_runtime30 = __toESM(require_jsx_runtime());
  var dongTab = (M, si) => Math.min(M.D.tab || 0, M.SX[si].parts.length - 1);
  var khoaDoc = (M, si) => `a2:${M.T.id}:${si}:${M.D.tab || 0}`;
  function DauCau2({ M, si, q, chu: chu6, hl = null }) {
    const v = M.tra(si, q), ma2 = si + ":" + q.n, k = M.SX[si].k;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "eq-h", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h4", { children: `${q.n}.${chu6 ? " " + chu6 : ""}` }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "rl-acts", children: M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        import_html23.Html,
        {
          h: import_app34.A.rl.chip(hl) + import_app34.A.askCtx(
            {
              where: `Thi thử · ${M.T.title} · ${TEN[k]} câu ${q.n}`,
              part: k,
              q: chu6 || q.q || "",
              mine: v == null || v === "" ? "Bỏ trống" : q.opts ? import_app34.A.optTxt(q.opts, v) : String(v),
              right: q.opts ? import_app34.A.optTxt(q.opts, q.a) : "",
              opts: q.opts
            },
            "sm"
          )
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(NutDanhDau, { ma: ma2, bat: !!M.D.fl[ma2], bam: () => M.danhDau(ma2) }) })
    ] });
  }
  function ChonABCD({ M, si, q }) {
    const v = M.tra(si, q);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
      M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(LoiGiai, { dung: v === q.a, dap: "ABCD"[q.a], ex: q.ex, trong: v == null }) : null
    ] });
  }
  function DoanNghe({ M, g, loi: loi2, ten }) {
    const dang = M.dangNghe === g;
    if (M.daNop)
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(NgheLai, { g, dang, ten, phat: M.phat, children: loi2 });
    const { nua: nua2, con } = M.conNghe(g);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ONghe, { ma: g, dang, khoa: con <= 0 && !dang, nhan: "Nghe " + ten, ten, bam: () => M.phat(g), children: dang ? "Đang phát…" : nua2 ? import_app34.A.uiTx("tsCut") : con > 0 ? `Bấm để nghe. Còn ${con}/${M.luotNghe} lượt nghe.` : `Đã nghe đủ ${M.luotNghe} lượt.` });
  }
  var TheNghe = ({ M, P }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DoanNghe, { M, g: P.g, loi: P.audio, ten: P.title }) });
  function HaiCot({ M, si, P, children }) {
    const K = khoaDoc(M, si);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "exam a2-two", ...khungDoc(K), children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.rl.tabs(K, M.soLam(si, P.items), P.items.reduce((t4, q) => t4 + soY(q), 0)) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "sticky rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.rl.passage({ key: K, paras: P.text }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "stack rl-col-q", children })
    ] });
  }
  function TheQT({ M, si, q }) {
    const done = M.daNop, Q2 = q.Q, v = M.tra(si, q) || import_app34.A.qt.fresh(Q2), tu = q.kind === "sf", ten = import_app34.A.qt.name(Q2.kind), de = Q2.p || Q2.instr || "", ma2 = si + ":" + q.n, n = soCau2(q);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("article", { className: "card eq" + import_app34.A.rl.cur(khoaDoc(M, si), q.n), ...theCau(q.n), children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "eq-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h4", { children: tu ? de || ten : `${n}.${de ? " " + de : ""}` }),
        tu ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "rl-acts", children: done ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          import_html23.Html,
          {
            h: import_app34.A.askCtx(
              {
                where: `Thi thử · ${M.T.title} · ${TEN[M.SX[si].k]} câu ${n}`,
                part: M.SX[si].k,
                q: de || ten,
                mine: M.daLam(si, q) ? import_app34.A.qt.userText(Q2, v) : "Bỏ trống",
                right: import_app34.A.qt.answerText(Q2)
              },
              "sm"
            )
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(NutDanhDau, { ma: ma2, bat: !!M.D.fl[ma2], bam: () => M.danhDau(ma2) }) })
      ] }),
      q.audio ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DoanNghe, { M, g: q.g, loi: q.audio, ten: tu ? ten : "Câu " + n }) : null,
      Q2.ctx ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "sent ctx", children: Q2.ctx }) : null,
      Q2.s && !import_app34.A.qt.ownsS(Q2.kind) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "sent", children: Q2.s }) : null,
      Q2.img ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "pic pic-img", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("img", { src: Q2.img, alt: "", loading: "lazy" }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(KhungCau, { "data-mq": q.n, lan: 0, h: import_app34.A.qt.body(Q2, v, { checked: done, exam: !done, qi: "", n0: tu ? 0 : +q.n - 1 }) }),
      done && !tu ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(KetQuaQT, { M, si, q }) : null,
      done && tu ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CauMau, { chu: Q2.sample }) : null
    ] });
  }
  function KetQuaQT({ M, si, q }) {
    const Q2 = q.Q, g = M.duoc(si, q), w = soY(q), du = g === w, x = import_app34.A.qt.EXT[Q2.kind];
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: `fb ${du ? "ok" : g ? "some" : "no"} qx`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "fbs-res", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Icon, { ve: du ? "check" : g ? "info" : "x", s: 18 }),
        " ",
        du ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Chính xác" + (w > 1 ? `, đúng cả ${w} ý` : "") }) : M.daLam(si, q) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.qt.noText(Q2, M.tra(si, q)) }) : x && x.partial ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Bỏ trống. " + import_app34.A.uiTx("qxFix") }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { children: [
          "Bỏ trống. Đáp án đúng: ",
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: import_app34.A.qt.answerText(Q2) })
        ] })
      ] }),
      Q2.ex ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "qx-say", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Be, { mood: du ? "ok" : "think", s: 36 }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.buddyName() }),
          ": " + Q2.ex
        ] })
      ] }) : null
    ] });
  }
  function DienDoan({ M, si, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "card pad passage a2-pass", tabIndex: 0, children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { children: String(P.text).split(/(\(\d+\) ___)/).map((t4, i) => {
        const m = i % 2 ? P.items[parseInt(t4.slice(1)) - 1] : null;
        if (!m) return t4;
        const v = M.tra(si, m);
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("mark", { className: "a2-gap" + (v != null ? " on" : ""), children: `(${m.n}) ${v != null ? m.opts[v] : "______"}` }, i);
      }) }) }),
      P.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("article", { className: "card eq a2-q" + import_app34.A.rl.cur(khoaDoc(M, si), q.n), ...theCau(q.n), children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DauCau2, { M, si, q }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChonABCD, { M, si, q })
      ] }, q.n))
    ] });
  }
  function GhepThongBao({ M, si, P }) {
    const N = P.notices;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "a2-notices", children: N.map((x) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "a2-notice", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: x[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: x[1] })
      ] }, x[0])) }),
      P.items.map((q) => {
        const v = M.tra(si, q);
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("article", { className: "card eq a2-q" + import_app34.A.rl.cur(khoaDoc(M, si), q.n), ...theCau(q.n), children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DauCau2, { M, si, q, chu: q.q }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "a2-letters", children: N.map(([l]) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
          M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(LoiGiai, { dung: v === q.a, dap: q.a, ex: q.ex, trong: v == null }) : null
        ] }, q.n);
      })
    ] });
  }
  function DienMau({ M, si, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card pad a2-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "eyebrow", children: P.formTitle || "Notes" }),
      (P.given || []).map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "a2-fill given", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("label", { children: g[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "a2-in", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("i", { children: g[1] }) })
      ] }, "g" + i)),
      P.items.map((q) => {
        const v = M.tra(si, q) || "", ok = M.dung1(q, v);
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "a2-fill", ...theCau(q.n), children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { htmlFor: "f" + q.n, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: q.n + "." }),
            " " + q.label
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { className: "a2-in", children: [
            q.pre ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: q.pre }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
            q.suf ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: q.suf }) : null
          ] }),
          M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "fb " + (ok ? "ok" : "no"), children: [
            ok ? null : "Đáp án: ",
            ok ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: q.ans[0] }),
            (ok ? "" : ". ") + (q.ex || "")
          ] }) : null
        ] }, q.n);
      })
    ] });
  }
  function VietCau({ M, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "card pad stack", children: P.raw.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "a2-build", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "cue", children: `${i + 1}. ${it[0]}` }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
      M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "fb ok", children: "Câu mẫu: " + it[1] }) : null
    ] }, i)) });
  }
  function VietBai({ M, si, P }) {
    const wi = M.SX[si].parts.indexOf(P), t4 = M.D.wt[wi] || "", n = import_app34.A.words(t4);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "exam a2-two ex-write", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { style: { fontSize: 17, lineHeight: 1.6, whiteSpace: "pre-line" }, children: P.prompt }) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "textarea",
          {
            className: "write",
            "data-wt": wi,
            style: { minHeight: 220 },
            placeholder: "Bắt đầu viết…",
            disabled: M.daNop,
            value: t4,
            onChange: (e) => M.vietBai(wi, e.target.value)
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "wc" + (n >= P.min ? " ok" : ""), id: "wc" + wi, children: `${n} / ${P.min} từ` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "stack sticky", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card pad stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: "Tiêu chí" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { className: "mk-ul", children: P.checks.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("li", { children: c }, i)) })
        ] }),
        M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(BaiMau, { ten: "Bài mẫu", chu: P.sample }) : null
      ] })
    ] });
  }
  function PhanNoi({ M, si, P }) {
    const pi = M.SX[si].parts.indexOf(P);
    return P.raw.map((x, i) => {
      const it = x, id = `${si}:${pi}:${i}`, on = M.spk && M.spk.id === id ? M.spk : null, cb = on && on.phase === "prep";
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("article", { className: "card q-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "q-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "tag t-red", children: `${P.title} · ${i + 1}` }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: `${it.prep ? "Chuẩn bị " + import_app34.A.fmt(it.prep) : "Nói ngay, không có giờ chuẩn bị"} · Nói ${import_app34.A.fmt(it.lim)}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "q-stage", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "ask", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "bub", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Icon, { ve: "chat" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "who", children: "Giám khảo hỏi" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "say", style: { whiteSpace: "pre-line" }, children: it.q })
        ] }) }),
        M.daNop ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "rec", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { className: "btn btn-sm " + (on && !cb ? "b-dark" : "b-r"), "data-spk": id, onClick: () => M.noi(id, it), children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Icon, { ve: "mic" }),
            " " + (cb ? "Bỏ qua chuẩn bị" : on ? "Dừng" : "Bắt đầu")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "hint", children: cb ? "Đang chuẩn bị, ghi nhanh ý chính…" : on ? "Đang tính giờ nói…" : "Bấm để bắt đầu, nói to câu trả lời." }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongHo, { M, id: "spk-" + id.replace(/:/g, "-"), cls: "clock", con: () => M.spk && M.spk.id === id ? M.spk.time : it.prep || it.lim })
        ] }),
        on ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.ghi.html(M.gk(id)) }),
        M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CauMau, { chu: it.sample }) : null
      ] }, i);
    });
  }
  function RuotPhan(x) {
    const { M, si, P } = x;
    if (P.type === "qt") {
      const L = P.list.map((q) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TheQT, { M, si, q }, q.n));
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
        P.audio ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TheNghe, { M, P }) : null,
        P.text && P.text.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(HaiCot, { ...x, children: L }) : L
      ] });
    }
    if (P.type === "sets") return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(BoCau, { ...x });
    if (P.type === "cloze") return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DienDoan, { ...x });
    if (P.type === "match") return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(GhepThongBao, { ...x });
    if (P.type === "fill")
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
        P.docs ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "a2-docs", children: P.docs.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: d.h }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { children: d.body })
        ] }, i)) }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TheNghe, { M, P }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DienMau, { ...x })
      ] });
    if (P.type === "mcq" && P.text) {
      const K = khoaDoc(M, si);
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(HaiCot, { ...x, children: P.items.map((q) => {
        const hl = M.daNop ? import_app34.A.rl.paras(P.text, { para: q.para, q: q.q, ex: q.ex, ev: q.ev }) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("article", { className: "card eq" + import_app34.A.rl.cur(K, q.n), ...theCau(q.n, hl), children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DauCau2, { M, si, q, chu: q.q, hl }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChonABCD, { M, si, q })
        ] }, q.n);
      }) });
    }
    if (P.type === "mcq" || P.type === "mcq1")
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
        P.type === "mcq1" ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TheNghe, { M, P }) : null,
        P.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("article", { className: "card eq" + import_app34.A.rl.cur(khoaDoc(M, si), q.n), ...theCau(q.n), children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DauCau2, { M, si, q, chu: q.q }),
          P.type === "mcq" && q.audio ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DoanNghe, { M, g: q.g, loi: q.audio, ten: "Đoạn " + q.n }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChonABCD, { M, si, q })
        ] }, q.n))
      ] });
    if (P.type === "build") return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(VietCau, { ...x });
    if (P.type === "write") return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(VietBai, { ...x });
    if (P.type === "speak") return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(PhanNoi, { ...x });
    return null;
  }
  function ThanhSo({ M, si }) {
    useNhip(M, "go");
    const S = M.SX[si], t4 = dongTab(M, si), done = M.daNop, P = S.parts[t4];
    if (!S.qs.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      import_html23.Html,
      {
        h: import_app34.A.rl.nav(
          (P.type === "sets" ? P.items : S.qs).map((q) => {
            const did = M.daLam(si, q), w = soY(q), got = done ? M.duoc(si, q) : 0;
            return {
              n: soCau2(q),
              w,
              did,
              got,
              attr: `data-go="${q.part}" data-gon="${q.n}" id="nq${q.n}"`,
              ans: did >= w,
              fl: !done && !!M.D.fl[si + ":" + q.n],
              cur: q.part === t4,
              res: done ? got === w ? "good" : got ? "some" : did ? "bad" : "skip" : null
            };
          }),
          { hint: done ? "Bấm số câu để xem lại lời giải." : "Bấm số câu để nhảy tới câu đó." }
        )
      }
    );
  }
  function DaLam({ M, si }) {
    useNhip(M, "go");
    const S = M.SX[si];
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "muted", children: S.qs.length ? `Đã làm ${M.soLam(si)}/${M.tong(si)} câu` : S.k === "speaking" ? "Phần Nói tự luyện theo đồng hồ, câu mẫu hiện sau khi nộp" : "Phần Viết tự chấm theo tiêu chí và bài mẫu" });
  }
  function MotPhan({ M, si }) {
    const S = M.SX[si], t4 = dongTab(M, si), P = S.parts[t4], sau = S.parts[t4 + 1];
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "stack a2-sec", ...khungDoc(khoaDoc(M, si)), children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        HangTab,
        {
          kieu: "tab",
          nay: t4,
          mo: (i) => M.moTab(i),
          ds: S.parts.map((x, i) => {
            const c = x.items[x.items.length - 1];
            return { ma: i, ten: x.title + (c ? ` (${x.items[0].n}–${c.m || c.n})` : "") };
          })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ThanhSo, { M, si }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card pad a2-note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: P.title }),
        " · " + (P.note || "")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(RuotPhan, { M, si, P }),
      M.daNop ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "mk-foot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DaLam, { M, si }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn " + (sau ? "b-q" : "b-r"), "data-act": "submitsec", onClick: M.nopPhan, children: "Nộp bài " + TEN[S.k] }),
        sau ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-r", "data-act": "nexttab", onClick: () => M.moTab(t4 + 1), children: sau.title + " ›" }) : null
      ] })
    ] });
  }
  function saiNhieu(M) {
    const g = {};
    M.coCau.forEach(
      (si) => M.SX[si].qs.forEach((q) => {
        const mat = M.daLam(si, q) - M.duoc(si, q), k2 = TEN[M.SX[si].k] + " " + M.SX[si].parts[q.part].title;
        if (mat > 0) g[k2] = (g[k2] || 0) + mat;
      })
    );
    const k = Object.keys(g).sort((x, y) => g[y] - g[x])[0];
    return k && g[k] > 1 ? k : "";
  }
  function KetQua4({ M }) {
    const { SX, D, T: T2 } = M, { ok, all, lam } = M.caDe(), rv = Math.min(D.rev || 0, SX.length - 1), tuCham = SX.filter((x) => !x.qs.length).map((x) => TEN[x.k]).join(" và "), est = import_app34.A.mockSets.score(T2, (k) => {
      const i = SX.findIndex((x) => x.k === k);
      return i < 0 ? null : [M.diem(i), M.tong(i)];
    });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "stack mk-res", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "card pad score rl-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "eyebrow", children: "Kết quả thi thử " + M.nhanDe }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "big", children: [
            ok,
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/" + all })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: `Đúng ${all ? Math.round(ok / all * 100) : 0}% phần ${M.tenCham()}.` + (tuCham ? ` Phần ${tuCham} tự đối chiếu với bài mẫu.` : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.rl.say({ right: ok, total: all, skip: all - lam, where: saiNhieu(M) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Thi lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "btn b-r", href: "#/thi-thu", children: "Đề khác" })
        ] })
      ] }),
      est ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "ts-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { children: import_app34.A.uiTx("tsEst") }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: `${est.lo} – ${est.hi}` }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: import_app34.A.uiTx("tsEstLR", { nghe: est.l, doc: est.r }) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: import_app34.A.uiTx("tsEstNote") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.clk.note(import_app34.A.clk.sum(D.clk)) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "mk-scores", children: SX.map((x, si) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ODiem, { k: x.k, so: x.qs.length ? `${M.diem(si)}/${M.tong(si)}` : x.parts.length + " phần", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { children: x.qs.length ? "câu đúng" : x.k === "speaking" ? "xem câu mẫu bên dưới" : "xem bài mẫu bên dưới" }) }, si)) }),
      tuCham ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "mk-note-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted mk-note", children: `Phần ${tuCham} hãy tự đối chiếu với bài mẫu, hoặc chọn gói Chấm, chữa đề thi thử 1-1 để Mentor chấm và chữa chi tiết.` }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html23.Html, { h: import_app34.A.comboBtn() })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(VaoSoSai, { id: T2.id, chu: "Ôn lại các câu làm sai của đề này, làm lại ngay trong sổ." }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(HangTab, { kieu: "rev", nay: rv, mo: (i) => M.xemLai(i), ds: SX.map((x, i) => ({ ma: i, ten: "Xem lại " + TEN[x.k] })) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(MotPhan, { M, si: rv }, `${rv}-${D.tab}`)
    ] });
  }
  function ThiNhieuPhan({ M }) {
    const { D, T: T2, SX } = M, s = D.sec, S = SX[s];
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "lesson mock", ...useMay(M), children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        ThanhThi,
        {
          M,
          T: T2,
          tren: "Thi thử · " + M.nhanDe,
          ten: SX.map((x) => TEN[x.k]),
          nay: s,
          cachLam: S && import_app34.A.examHowOf ? import_app34.A.examHowOf(S.k, S.parts[dongTab(M, s)]) : "",
          con: () => D.left[s]
        }
      ),
      s === -1 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        TruocThi,
        {
          T: T2,
          nhan: M.nhanDe,
          phu: `Dạng đề ${M.nhanDe}: ${SX.map((x) => TEN[x.k]).join(" → ")}. Chủ đề: ${T2.theme || ""}.`,
          phan: SX.map((x, i) => ({ k: x.k, chu: `${x.mins} phút · ${x.qs.length ? M.tong(i) + " câu" : x.parts.length + " phần"}` })),
          luuY: [
            `Mỗi bài nghe được nghe ${M.luotNghe} lần.`,
            ...SX.some((x) => x.parts.some((P) => P.type === "fill")) ? ["Câu điền từ: viết không quá 3 từ và/hoặc một con số."] : [],
            ...SX.some((x) => x.k === "speaking") ? ["Phần Nói: đọc câu hỏi, bấm Bắt đầu rồi nói to theo đồng hồ; câu mẫu hiện sau khi nộp."] : [],
            "Phần đã nộp thì không quay lại được. Khi hết giờ, bài được tự nộp.",
            "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.",
            "Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé."
          ],
          batDau: M.batDau
        }
      ) : M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(KetQua4, { M }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(MotPhan, { M, si: s }, `${s}-${D.tab}`)
    ] });
  }

  // man/thi-thu/ThiVstep.tsx
  var import_app35 = __toESM(require_app());
  var import_html24 = __toESM(require_html());
  var import_jsx_runtime31 = __toESM(require_jsx_runtime());
  var soTu = (ix) => ix.length ? ` (${ix[0]}–${ix[ix.length - 1]})` : "";
  var coSo = (v) => v.toFixed(1).replace(".", ",");
  function MotCau2({ M, q, i, k, hl = null }) {
    const { D, T: T2, daNop } = M, v = (k === "L" ? D.pL : D.pR)[i], ma2 = k + i;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "eq-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h4", { children: `${i + 1}. ${q.q}` }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "rl-acts", children: daNop ? (
          /* Hỏi Mentor câu này chỉ có ở màn xem lại sau khi nộp (đang thi thì không, như phòng thi thật) */
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            import_html24.Html,
            {
              h: import_app35.A.rl.chip(hl) + import_app35.A.askCtx(
                {
                  where: `Thi thử · ${T2.title} · ${k === "L" ? "Nghe" : "Đọc"} câu ${i + 1}`,
                  part: k === "L" ? "listen" : "reading",
                  q: q.q || "",
                  mine: v == null ? "Chưa làm" : import_app35.A.optTxt(q.opts, v),
                  right: import_app35.A.optTxt(q.opts, q.a),
                  opts: q.opts
                },
                "sm"
              )
            }
          )
        ) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(NutDanhDau, { ma: ma2, bat: !!D.fl[ma2], bam: () => M.danhDau(ma2) }) })
      ] }),
      k === "L" && q.part === 1 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DoanNghe2, { M, g: q.g, ten: "Đoạn " + (i + 1) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        PhuongAn,
        {
          opts: q.opts,
          chon: v,
          dung: daNop ? q.a : void 0,
          khoa: (o) => ({ ["data-" + k.toLowerCase()]: `${i}:${o}` }),
          bam: (o) => M.chon(k, i, o)
        }
      ),
      daNop ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(LoiGiai, { dung: v === q.a, dap: "ABCD"[q.a], ex: q.ex, trong: v == null }) : null
    ] });
  }
  function DoanNghe2({ M, g, ten }) {
    const dang = M.dangNghe === g, da = !!M.D.played[g], phat = (x) => M.phat(x);
    if (M.daNop) {
      const loi2 = M.loi(g), dau2 = M.LI.map((q, i) => q.g === g ? { n: i, text: import_app35.A.rl.evText(loi2, q.ex, q.ev) } : null).filter((x) => x && x.text);
      return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(NgheLai, { g, dang, ten, mo: true, phat, children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.markIn(loi2, dau2) }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ONghe, { ma: g, dang, khoa: da && !dang, nhan: "Nghe " + ten, ten, bam: () => phat(g), children: dang ? "Đang phát…" : da ? "Bạn đã nghe đoạn này. Khi thi, mỗi đoạn chỉ phát một lần." : "Bấm để nghe. Đoạn này chỉ phát một lần." });
  }
  function ThanhSo2({ M, k, trong, chi }) {
    const { D, daNop } = M, p2 = k === "L" ? D.pL : D.pR, o = (k === "L" ? M.LI : M.RI).map(
      (q, i) => chi && !trong(q) ? null : {
        n: i + 1,
        attr: `data-${k.toLowerCase()}go="${i}"`,
        ans: p2[i] != null,
        fl: !daNop && !!D.fl[k + i],
        cur: trong(q),
        res: daNop ? p2[i] == null ? "skip" : p2[i] === q.a ? "good" : "bad" : null
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.rl.nav(o.filter((x) => x !== null), { sticky: chi, hint: daNop ? "Bấm số câu để xem lại lời giải." : "Bấm số câu để nhảy tới câu đó." }) });
  }
  function Chan({ M, ten, k, con }) {
    if (M.daNop) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "mk-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "muted", children: `Đã làm ${Object.keys(k === "L" ? M.D.pL : M.D.pR).length}/${(k === "L" ? M.LI : M.RI).length} câu` }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn " + (con ? "b-q" : "b-r"), "data-act": "submitsec", onClick: M.nopPhan, children: "Nộp bài " + ten }),
      con ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn b-r", "data-act": "nexttab", onClick: () => M.moTab((M.D.tab || 0) + 1), children: "Phần tiếp ›" }) : null
    ] });
  }
  function Nghe2({ M }) {
    const { LI, KL, T: T2 } = M, o = M.D.tab || 0, so2 = o + 1;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "exam", style: cot(860), ...khungDoc(KL), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        HangTab,
        {
          kieu: "tab",
          nay: o,
          mo: (i) => M.moTab(i),
          ds: ["Thông báo ngắn", "Hội thoại", "Bài nói"].map((t4, i) => ({
            ma: i,
            ten: `Part ${i + 1} · ${t4}` + soTu(LI.map((q, j) => q.part === i + 1 ? j + 1 : 0).filter(Boolean))
          }))
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ThanhSo2, { M, k: "L", trong: (q) => q.part === so2 }),
      so2 === 1 ? LI.map(
        (q, i) => q.part === 1 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("article", { className: "card eq" + import_app35.A.rl.cur(KL, i), ...theCau(i), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(MotCau2, { M, q, i, k: "L" }) }, i) : null
      ) : (so2 === 2 ? T2.L.p2 : T2.L.p3).map((c, ci) => {
        const g = `p${so2}-${ci}`;
        return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("article", { className: "card eq", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "eyebrow", children: c.title }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DoanNghe2, { M, g, ten: c.title }),
          LI.map(
            (q, i) => q.g === g ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "mk-sub" + import_app35.A.rl.cur(KL, i), ...theCau(i), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(MotCau2, { M, q, i, k: "L" }) }, i) : null
          )
        ] }, g);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Chan, { M, ten: "Nghe", k: "L", con: o < 2 })
    ] }) });
  }
  function Doc({ M }) {
    const { RI, T: T2, D, daNop } = M, p2 = D.tab || 0, Pg = T2.R[p2], K = `m:${T2.id}:r${p2}`;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack mk-read", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        HangTab,
        {
          kieu: "tab",
          nay: p2,
          mo: (i) => M.moTab(i),
          ds: T2.R.map((x, i) => ({ ma: i, ten: `Bài ${i + 1}` + soTu(RI.map((q, j) => q.pass === i ? j + 1 : 0).filter(Boolean)) }))
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "exam", ...khungDoc(K), children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.rl.tabs(K, RI.filter((q, i) => q.pass === p2 && D.pR[i] != null).length, RI.filter((q) => q.pass === p2).length) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "sticky rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.rl.passage({ key: K, title: Pg.title, paras: Pg.text }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack rl-col-q", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ThanhSo2, { M, k: "R", trong: (q) => q.pass === p2, chi: true }),
          RI.map((q, i) => {
            if (q.pass !== p2) return null;
            const hl = daNop ? import_app35.A.rl.paras(Pg.text, { para: q.para, q: q.q, ex: q.ex, ev: q.ev }) : null;
            return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("article", { className: "card eq" + import_app35.A.rl.cur(K, i), id: "rq" + i, ...theCau(i, hl), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(MotCau2, { M, q, i, k: "R", hl }) }, i);
          }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Chan, { M, ten: "Đọc", k: "R", con: p2 < T2.R.length - 1 })
        ] })
      ] })
    ] });
  }
  function Viet({ M }) {
    const { D, T: T2, daNop } = M, o = D.tab || 0, W = T2.W[o], n = import_app35.A.words(D.texts[o]);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        HangTab,
        {
          kieu: "tab",
          nay: o,
          mo: (i) => M.moTab(i),
          ds: T2.W.map((w, i) => ({
            ma: i,
            ten: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
              `${w.task} · ${w.min}+ từ (`,
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { "data-wn": i, children: import_app35.A.words(D.texts[i]) }),
              " từ)"
            ] })
          }))
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "exam ex-write", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "card pad stack", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "eyebrow", children: `${W.task} · gợi ý ${W.mins} phút · chiếm ${o ? "2/3" : "1/3"} điểm Viết` }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { style: { fontSize: 17, lineHeight: 1.6 }, children: W.prompt })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("label", { htmlFor: "essay", className: "vh", children: "Bài viết" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "textarea",
            {
              id: "essay",
              className: "write",
              style: { minHeight: 340 },
              placeholder: "Bắt đầu viết…",
              disabled: daNop,
              value: D.texts[o],
              onChange: (e) => M.viet(e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "wc" + (n >= W.min ? " ok" : ""), id: "wc", children: `${n} / ${W.min} từ` }),
            daNop ? null : /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: "row", style: { gap: 8 }, children: [
              o === 0 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn b-o", "data-act": "nexttab", onClick: () => M.moTab(1), children: "Task 2 ›" }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn b-r", "data-act": "submitsec", onClick: M.nopPhan, children: "Nộp bài Viết" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack sticky", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "card pad stack", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: "Tiêu chí chấm" }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ul", { className: "mk-ul", children: W.checks.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("li", { children: c }, i)) })
          ] }),
          daNop ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(BaiMau, { chu: W.sample }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "card pad muted", style: { fontSize: 14 }, children: "Bài mẫu hiện sau khi nộp toàn bộ bài thi." })
        ] })
      ] })
    ] });
  }
  function Noi({ M }) {
    const { D, T: T2 } = M, s = T2.S[D.st];
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "exam", style: cot(820), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "card q-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "q-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "tag t-red", children: s.part }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: `${s.prep ? "Chuẩn bị " + import_app35.A.fmt(s.prep) : "Nói ngay, không có giờ chuẩn bị"} · Nói ${import_app35.A.fmt(s.lim)}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DeNoi, { s, moRong: true }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ThanhNoi, { M, sp: () => M.sp, chuanBi: () => s.prep || 0, lim: s.lim }),
      M.sp && M.sp.phase === "end" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.ghi.html(M.gk(D.st)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "q-foot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "mid", children: `${D.st + 1}/${T2.S.length}` }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn b-r", "data-act": "snext", onClick: M.cauNoiSau, children: D.st === T2.S.length - 1 ? "Nộp bài thi" : "Tiếp →" })
      ] })
    ] }, D.st) });
  }
  function nhanXetGio(M) {
    const { D, LI, RI, S, T: T2 } = M, han = (k) => S[k].mins * 60, dung = (k) => Math.min(han(k), Math.max(0, M.daDung(k)));
    return import_app35.A.tm.mock({
      L: { S: import_app35.A.tm.mcq(D.tm.L, LI, D.pL, han(0), dung(0), true) },
      R: {
        S: import_app35.A.tm.mcq(D.tm.R, RI, D.pR, han(1), dung(1), false),
        pass: T2.R.map((p2, i) => {
          const ids = RI.map((q, j) => j).filter((j) => RI[j].pass === i);
          return { t: D.tm.tab.R[i] || 0, n: ids.length, r: ids.filter((j) => D.pR[j] === RI[j].a).length };
        })
      },
      W: { used: dung(2), limit: han(2), tasks: T2.W.map((w, i) => ({ t: D.tm.tab.W[i] || 0, w: import_app35.A.words(D.texts[i]), min: w.min })) }
    });
  }
  function saiNhieu2(M) {
    const g = {}, dem = (k2) => g[k2] = (g[k2] || 0) + 1;
    M.LI.forEach((q, i) => M.D.pL[i] != null && M.D.pL[i] !== q.a && dem("Nghe Part " + q.part));
    M.RI.forEach((q, i) => M.D.pR[i] != null && M.D.pR[i] !== q.a && dem("Đọc bài " + (q.pass + 1)));
    const k = Object.keys(g).sort((x, y) => g[y] - g[x])[0];
    return k && g[k] > 1 ? k : "";
  }
  function TuCham({ M, k }) {
    const v = M.D.self[k];
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
      "select",
      {
        className: "mk-sel",
        "data-self": k,
        "aria-label": "Tự chấm " + (k === "W" ? "Viết" : "Nói"),
        value: v == null ? "" : v,
        onChange: (e) => M.tuCham(k, e.target.value),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("option", { value: "", children: "Tự chấm…" }),
          Array.from({ length: 21 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("option", { value: i / 2, children: coSo(i / 2) }, i))
        ]
      }
    );
  }
  function KetQua5({ M }) {
    const { D, T: T2, LI, RI } = M, all = M.diemTong(), muc = all == null ? "" : import_app35.A.mockBand(all), rev = D.rev || "L", dL = M.dungL(), dR = M.dungR(), diem5 = (v) => v == null ? "—" : coSo(v);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "stack mk-res", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("section", { className: "card pad score rl-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "eyebrow", children: "Kết quả thi thử" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "big", children: [
            all == null ? "…" : coSo(all),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/10" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "muted", children: all == null ? "Bạn tự chấm phần Viết và Nói để xem điểm tổng và trình độ ước tính nhé." : (/^Chưa/.test(muc) ? muc : "Ước tính " + muc) + ". Điểm tổng là trung bình 4 kỹ năng, làm tròn 0,5." }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.rl.say({ right: dL + dR, total: LI.length + RI.length, skip: LI.length + RI.length - M.soLam(), where: saiNhieu2(M) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Thi lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "btn b-o", href: "#/thi-thu", children: "Đề khác" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.clk.note(import_app35.A.clk.sum(D.clk)) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "mk-scores", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ODiem, { k: "listening", so: diem5(M.diemL()), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("small", { children: `${dL}/${LI.length} câu đúng` }) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ODiem, { k: "reading", so: diem5(M.diemR()), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("small", { children: `${dR}/${RI.length} câu đúng` }) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ODiem, { k: "writing", so: diem5(D.self.W), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(TuCham, { M, k: "W" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ODiem, { k: "speaking", so: diem5(D.self.S), children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(TuCham, { M, k: "S" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "mk-note-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "muted mk-note", children: (0, import_app35.chu)(
          "mkScoreNote",
          "Điểm Nghe và Đọc được quy đổi từ số câu đúng sang thang 10, nên có thể lệch một chút so với bảng quy đổi chính thức. Với phần Viết và Nói, bạn tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc chọn gói Chấm, chữa đề thi thử 1-1 để Mentor chấm."
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.comboBtn() })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: nhanXetGio(M) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(VaoSoSai, { id: T2.id, chu: "Bạn xem lại và làm lại những câu Nghe, Đọc đã sai của đề này ngay trong sổ." }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Ruot, { M, k: rev }, rev + D.tab)
    ] });
  }
  var Ruot = ({ M, k }) => k === "L" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Nghe2, { M }) : k === "R" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Doc, { M }) : k === "W" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Viet, { M }) : M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html24.Html, { h: import_app35.A.ghi.list(M.T.S.map((s, i) => ({ t: s.q, k: M.gk(i), s: s.sample || "" }))) }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Noi, { M });
  var LUU_Y = [
    "Làm lần lượt Nghe → Đọc → Viết → Nói. Khi đã nộp một phần, bạn không quay lại phần đó được.",
    "Mỗi đoạn nghe chỉ phát một lần, nên bạn đeo tai nghe và chuẩn bị sẵn trước khi bấm nghe.",
    "Khi hết giờ của một phần, bài làm phần đó được tự nộp.",
    "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.",
    "Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé."
  ];
  function ThiVstep({ M }) {
    const { D, T: T2, S } = M, s = D.sec;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "lesson mock", ...useMay(M), children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        ThanhThi,
        {
          M,
          T: T2,
          tren: "Thi thử VSTEP",
          ten: S.map((x) => x.name),
          nay: s,
          cachLam: S[s] && import_app35.A.examHowOf ? import_app35.A.examHowOf(S[s].k) : "",
          con: s < 3 ? () => D.left[s] : void 0,
          giua: s === 3 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "tag t-red", children: `Nói ${D.st + 1}/${T2.S.length}` }) : null
        }
      ),
      s === -1 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        TruocThi,
        {
          T: T2,
          phu: `Chủ đề xuyên suốt: ${T2.theme || ""}`,
          phan: S.map((x) => ({
            k: x.k,
            chu: x.k === "speaking" ? "khoảng 12 phút · 3 phần" : `${x.mins} phút · ${x.k === "writing" ? "2 bài" : x.n + " câu"}`
          })),
          luuY: LUU_Y,
          batDau: M.batDau
        }
      ) : s === 4 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(KetQua5, { M }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Ruot, { M, k: ["L", "R", "W", "S"][s] }, s + "-" + D.tab)
    ] });
  }

  // man/thi-thu/Thi.tsx
  var import_jsx_runtime32 = __toESM(require_jsx_runtime());
  (0, import_man24.dangKy)("mock", (ma2) => {
    const id = ma2 || "";
    if (!import_app36.A.guestCan("m", id) && !import_app36.A.testDone("m", id))
      return () => import_app36.A.testWall("Thi thử", "m", id);
    const T2 = import_app36.A.MOCKS.find((x) => x.id === id);
    if (!T2) return null;
    const soan = (phan2) => "#/soan/thi-thu/" + import_app36.A.MOCKS.indexOf(T2) + (phan2 === "" ? "" : "/" + phan2);
    if (T2.secs) {
      const M2 = new MayNhieuPhan(T2);
      return { title: T2.title, full: true, edit: () => soan(M2.D.sec >= 0 && !M2.daNop ? M2.D.sec : ""), than: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(ThiNhieuPhan, { M: M2 }) };
    }
    const M = new MayVstep(T2);
    return { title: T2.title, full: true, edit: () => soan(M.D.sec < 0 || M.daNop ? "" : M.D.sec + (M.D.sec < 2 ? "/" + (M.D.tab || 0) : "")), than: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(ThiVstep, { M }) };
  });

  // man/hoi-mentor/HoiMentor.tsx
  var import_react24 = __toESM(require_react());
  var import_app45 = __toESM(require_app());
  var import_chung48 = __toESM(require_chung());
  var import_html28 = __toESM(require_html());
  var import_man26 = __toESM(require_man());

  // man/hoi-mentor/chung.tsx
  var import_react20 = __toESM(require_react());
  var import_app37 = __toESM(require_app());
  var import_chung34 = __toESM(require_chung());
  var import_jsx_runtime33 = __toESM(require_jsx_runtime());
  var Q = import_app37.A.mq;
  var T = (k, v) => Q.tx(k, v);
  var C = () => Q.cfg();
  var mmss2 = (ms) => {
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
  var dienThoai = () => matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  var sapHet = (e) => Q.turnLeft(e) <= (C().warnMins || 1) * 6e4;
  var coKyNang2 = (e) => !!e.skill && e.skill !== T("skillAny");
  function useMoiGiay() {
    const ve3 = (0, import_react20.useReducer)((n) => n + 1, 0)[1];
    (0, import_react20.useEffect)(() => Q.moiGiay(() => ve3()), []);
  }
  var DsTep = ({ ds }) => ds && ds.length ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { className: "mq-files", children: ds.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("span", { className: "mq-file", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_chung34.Icon, { ve: "clip", s: 13 }),
    " ",
    f.name
  ] }, i)) }) : null;
  var ChuHoi = ({ e, trong = "qNone" }) => Q.noQ(e.text) ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { className: "muted mq-noq", children: T(trong) }) : /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { children: e.text });
  function CauDam({ khoa, o, v, children }) {
    const [a, b] = T(khoa, { ...v, [o]: "\0" }).split("\0");
    return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
      a,
      children,
      b
    ] });
  }

  // man/hoi-mentor/ghi-chu.ts
  var KHOA3 = "itts-mq-mynote";
  var NGAY = 864e5;
  var docHet = () => {
    try {
      const o = JSON.parse(localStorage.getItem(KHOA3) || "{}"), now = Date.now();
      Object.keys(o).forEach((k) => {
        const cu = o[k] ? now - (+o[k].at || 0) : Infinity;
        if (cu > 30 * NGAY || o[k].sent && cu > 3 * NGAY) delete o[k];
      });
      return o;
    } catch (x) {
      return {};
    }
  };
  var luuHet = (o) => {
    try {
      localStorage.setItem(KHOA3, JSON.stringify(o));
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
        const o = docHet();
        if (o[id] && o[id].at === L.at) {
          o[id].sent = 1;
          luuHet(o);
        }
        const e = luot(id);
        if (e) Object.assign(e, { myNote: L.t, myNoteAt: Date.now() });
      }
      bao();
    });
  }
  function ghi(id, t4) {
    const o = docHet();
    o[id] = { t: t4, at: Date.now() };
    luuHet(o);
    loi.delete(id);
    clearTimeout(hen[id]);
    hen[id] = window.setTimeout(() => gui(id), 1200);
    bao();
  }
  function guiLaiGhiChu() {
    setTimeout(() => {
      const o = docHet();
      Object.keys(o).forEach((id) => {
        if (o[id].sent) return;
        loi.delete(id);
        gui(id);
      });
    }, 1500);
  }

  // man/hoi-mentor/LichSu.tsx
  var import_react22 = __toESM(require_react());
  var import_app40 = __toESM(require_app());
  var import_chung39 = __toESM(require_chung());
  var import_html26 = __toESM(require_html());

  // man/hoi-mentor/TrongPhong.tsx
  var import_react21 = __toESM(require_react());
  var import_app39 = __toESM(require_app());
  var import_chung37 = __toESM(require_chung());
  var import_html25 = __toESM(require_html());

  // man/hoi-mentor/phong-zoom.ts
  var import_app38 = __toESM(require_app());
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
  var ve = () => import_app38.A.rerenderView();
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
  var baoLoi = () => import_app38.A.toast(T("tZoomLink"), { type: "err", long: true, key: "mq-zoom" });
  var maLoi = (z) => z.code ? T("tZoomCode", { code: z.code }) : "-";
  function choDuocVao(id) {
    clearInterval(henDuyet);
    let n = 0;
    const xem = () => {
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
    xem();
    if (Z.choDuyet) henDuyet = window.setInterval(xem, 1e3);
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
    Q.ticket(e.id).then((t4) => {
      Z.dangMo = false;
      if (!t4 || !t4.signature) {
        Q.engage("");
        import_app38.A.toast(T("tNoZoom"), { type: "err", long: true, key: "mq-zoom" });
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
      Q.zoom.join(khung, t4, Q.meName() + (t4.code ? " (" + t4.code + ")" : ""), xong, { img: phongCua(e.room).img || "", mentor: L && L.by || "" }).then(() => {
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
        const xem = () => {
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
        xem();
        if (Z.noi) henHinh = window.setInterval(xem, 500);
      }).catch((err) => {
        const z = Q.zoom.why(err);
        dongZoom();
        Q.zoom.leave();
        if (z.kind === "notStarted") import_app38.A.toast(T("tZoomWait"), { type: "warn", long: true, key: "mq-zoom" });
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
  var import_jsx_runtime34 = __toESM(require_jsx_runtime());
  function DongHoLuot({ e, nhat }) {
    useMoiGiay();
    const dung = Q.paused(e), chu6 = Z.choDuyet && e.status !== "in" ? "tHeld" : e.status !== "in" ? "tEntering" : dung ? e.pz === "m" ? "tPauseM" : "tPauseS" : "tLeft";
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
      "span",
      {
        className: "mq-z-t" + (nhat ? " lite" : "") + (e.status !== "in" ? "" : dung ? " pause" : sapHet(e) ? " warn" : ""),
        "data-mq-turn": e.status === "in" ? "" : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung37.Icon, { ve: "timer", s: 15 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: T(chu6, { s: mmss2(Q.turnLeft(e)) }) })
        ]
      }
    );
  }
  function TuMentor({ e }) {
    const h = e.hw, dang = h && h.t && import_app39.A.QTYPES[h.t];
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
      h && dang ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("p", { className: "mq-hw", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("b", { children: [
          T("hwLabel"),
          ":"
        ] }),
        " ",
        import_app39.A.uiTx("hwItem", { dang: dang.name, n: h.n }),
        h.due ? " · " + import_app39.A.uiTx("hwDue", { ngay: h.due.slice(8, 10) + "/" + h.due.slice(5, 7) }) : null,
        h.msg ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("br", {}),
          h.msg
        ] }) : null,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
          "a",
          {
            className: "btn btn-sm b-o",
            href: "#/luyen-tap/bai-mentor/" + encodeURIComponent(e.id + "-" + (h.at || 0)),
            ...e.status === "in" ? { target: "_blank", rel: "noopener" } : {},
            children: import_app39.A.uiTx("hwGo")
          }
        )
      ] }) : null,
      (e.docs || []).length ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("ul", { className: "mq-docs", children: e.docs.map((z, i) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("a", { href: z.u, target: "_blank", rel: "noopener", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung37.Icon, { ve: "clip", s: 13 }),
        " ",
        z.t || z.u
      ] }) }, i)) }) : null
    ] });
  }
  var NoiDungHoi = ({ e, trong }) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
    coKyNang2(e) ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "tag t-blu", children: e.skill }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_html25.Html, { h: Q.ctxHTML(e.ctx) }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(ChuHoi, { e, trong }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(DsTep, { ds: e.files })
  ] });
  function OGhiChu({ e }) {
    const [go, dat] = (0, import_react21.useState)(null), ve3 = (0, import_react21.useReducer)((n) => n + 1, 0)[1];
    (0, import_react21.useEffect)(() => ngheGhiChu(ve3), []);
    const st = trangThaiGhiChu(e.id);
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("label", { className: "vh", htmlFor: "mq-mynote", children: T("tlNote") }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { className: "muted mq-tl-saved", children: st ? T(st) : "" })
    ] });
  }
  var NHO = {};
  function CongCu({ e }) {
    const ve3 = (0, import_react21.useReducer)((n2) => n2 + 1, 0)[1], G = NHO[e.id] = NHO[e.id] || { the: Q.noQ(e.text) && !(e.files || []).length && !e.ctx ? "n" : "q", xem: 0 }, n = (e.docs || []).length + (e.hw && e.hw.t ? 1 : 0);
    (0, import_react21.useLayoutEffect)(() => {
      if (n > G.xem && G.the === "q" && !G.tuChuyen && !dienThoai()) Object.assign(G, { tuChuyen: true, the: "m" });
      if (G.the === "m" && G.xem !== n) {
        G.xem = n;
        ve3();
      }
    }, [n]);
    const nut = (k, chu6) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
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
          T(chu6),
          k === "m" && n > G.xem ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "mq-tl-dot", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "vh", children: T("tlNew") })
          ] }) : null
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("aside", { className: "mq-tools", "aria-label": T("tlAria"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "sh-seg mq-tl-seg", role: "tablist", children: [
        nut("q", "tlQ"),
        nut("m", "tlM"),
        nut("n", "tlNote")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "mq-tl-body", role: "tabpanel", children: G.the === "q" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(NoiDungHoi, { e }) : G.the === "n" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(OGhiChu, { e }) : n ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(TuMentor, { e }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: "muted", children: T("tlMEmpty") }) })
    ] });
  }
  var DangNoi = ({ phong, chu: chu6 }) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-zheld", role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("span", { className: "mq-zring", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "mq-z-av", children: phong })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { children: T(chu6) })
  ] });
  function KhungZoom({ phong }) {
    const cho = (0, import_react21.useRef)(null);
    (0, import_react21.useLayoutEffect)(() => {
      if (Z.khung && Z.khung.parentNode !== cho.current) cho.current.appendChild(Z.khung);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { id: "mq-zslot", className: "mq-zslot", ref: cho, children: Z.noi ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(DangNoi, { phong, chu: "zConn" }) : Z.choDuyet ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(DangNoi, { phong, chu: "zHeld" }) : null });
  }
  var NutPhong = ({ viec, tat, ve: ve3, chu: chu6, bam }) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("button", { className: "mq-z-b" + (viec === "end" ? " end" : tat ? " off" : ""), "data-mqa": viec, "aria-pressed": viec === "end" ? void 0 : !tat, onClick: bam, children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung37.Icon, { ve: ve3, s: 20 }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { children: T(chu6) })
  ] });
  function TrongPhong({ m, e }) {
    const r = phongCua(e.room), ten = Q.roomLabel(r), that = Z.trong, doi = (k) => () => {
      m[k] = !m[k];
      import_app39.A.rerenderView();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("section", { className: "mq-zoom" + (that ? " mq-zreal" : ""), "data-tour-at": "mq-main", "aria-label": "Phòng Zoom " + ten, children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-z-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { children: ten }) }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(DongHoLuot, { e })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-zgrid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-zmain", children: [
          that ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(KhungZoom, { phong: soPhong(r) }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-z-stage", children: [
            /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-z-tile big", children: [
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "mq-z-av", children: soPhong(r) }),
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { children: Q.mentorOf(r).name || "Mentor" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-z-tile me", children: [
              m.cam ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "mq-z-av me", children: String(e.name || "B").split(" ").pop().charAt(0) }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "mq-z-off", children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung37.Icon, { ve: "videoOff", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { children: T("zYou") + (m.mic ? "" : " · " + T("zMicOff")) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mq-z-bar", children: [
            that ? null : /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(NutPhong, { viec: "mic", tat: !m.mic, ve: m.mic ? "mic" : "micOff", chu: m.mic ? "zMic" : "zMicOn", bam: doi("mic") }),
              /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(NutPhong, { viec: "cam", tat: !m.cam, ve: m.cam ? "video" : "videoOff", chu: m.cam ? "zCam" : "zCamOn", bam: doi("cam") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(NutPhong, { viec: "end", ve: "phoneOff", chu: that ? "zEnd" : "zLeave", bam: () => m.ketThuc(e) })
          ] }),
          that ? null : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: "mq-z-note", children: T("zDemo") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(CongCu, { e })
      ] })
    ] });
  }

  // man/hoi-mentor/LichSu.tsx
  var import_jsx_runtime35 = __toESM(require_jsx_runtime());
  var Dong2 = ({ cls, dau: dau2, nho: nho3, children }) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("li", { className: "mq-h" + (cls || ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "row", children: [
      dau2,
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("small", { className: "muted mq-hm", children: nho3 })
    ] }),
    children
  ] });
  var TU = { queue: "hFromQ", note: "hFromNote", tutor: "hFromTutor" };
  function DongHoi({ m, a }) {
    const tre = Q.askLate(a), tu = TU[a.from || ""] || a.trial && "hTrial", nut = (viec, ve3, chu6, bam) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("button", { className: "btn btn-sm b-o", "data-mqk": viec + "|" + a.id, onClick: () => bam(a), children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_chung39.Icon, { ve: ve3, s: 15 }),
      " ",
      T(chu6)
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
      Dong2,
      {
        dau: /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-blu", children: a.skill || "Câu hỏi" }),
          a.status === "ans" ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-grn", children: T("sAns") }) : a.status === "off" ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-gray", children: T("sOff") }) : /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-amb", children: T("sNew") }),
            tre ? null : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("small", { className: "muted mq-hm", children: T("aWhen", { next: Q.askTxt(a.at) }) })
          ] })
        ] }),
        nho: noi([T("hSent", { time: Q.when(a.at) }), tu && T(tu)]),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_html26.Html, { h: Q.ctxHTML(a.ctx) }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { children: a.text }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(DsTep, { ds: a.files }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_html26.Html, { h: Q.threadHTML(a) }),
          tre ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "mq-tre", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { children: import_app40.A.uiTx("mqLate") }),
            import_app40.A.zaloNo() ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
              "button",
              {
                type: "button",
                className: "btn btn-sm b-o",
                "data-mqtre": "",
                onClick: () => import_app40.A.zaloGo(import_app40.A.uiTx("mqLateZ"), [], "", { ask: import_app40.A.uiTx("mqLateAsk"), end: import_app40.A.uiTx("zmCheck") }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_chung39.Icon, { ve: "zalo", s: 16 }),
                  " ",
                  import_app40.A.uiTx("hbZalo")
                ]
              }
            ) : null
          ] }) : null,
          a.status === "off" ? null : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "row mq-hacts", children: a.status === "ans" ? nut("more", "chat", "bMore", (q) => m.hoiThem(q)) : /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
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
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
      Dong2,
      {
        dau: /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
          coKyNang2(e) ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-blu", children: e.skill }) : null,
          gap && e.lost ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-amb", children: T("hLost") }) : gap ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("span", { className: "tag t-grn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_chung39.Icon, { ve: "video", s: 13 }),
            " ",
            T("hMet")
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-gray", children: Q.skipTx(e) }),
          e.usedSession ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "tag t-gray", children: T("hUsed") }) : null
        ] }),
        nho: noi([
          e.mtn ? T("hWith", { who: e.mtn }) : Q.roomLabel(phongCua(e.room)),
          Q.when(e.inAt || e.at),
          gap && +(e.used || 0) > 0 && T("hDur", { t: mmss2(+e.used) })
        ]),
        children: [
          Q.noQ(e.text) ? null : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(ChuHoi, { e }),
          e.tip || (e.docs || []).length || e.hw && e.hw.t ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "mq-ans", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("b", { children: T("hTip", { who: e.noteBy || "Mentor" }) }),
            e.tip ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { children: e.tip }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(TuMentor, { e })
          ] }) : null,
          cuaMinh ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "mq-ans mq-mynote", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("b", { children: T("tlNoteH") }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { children: cuaMinh })
          ] }) : null
        ]
      }
    );
  }
  var nhom = (t4) => {
    const n = Math.round((Date.parse(Q.vday()) - Date.parse(Q.vday(t4))) / 864e5);
    return n <= 0 ? "gToday" : n === 1 ? "gYest" : n < 7 ? "gWeek" : n < 30 ? "gMonth" : "gOld";
  };
  function LichSu2({ m, d, loc, doiLoc }) {
    (0, import_react22.useEffect)(() => docLichSu(() => /^#\/hoi-mentor/.test(import_app40.A.loc.hash) && import_app40.A.rerenderView()));
    const hoi2 = d.asks.filter((a) => a.me).map((a) => ({ t: a.at, k: "a" + a.id, ve: /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(DongHoi, { m, a }) })), daCo2 = /* @__PURE__ */ new Set(), luot2 = d.list.concat(d.hist, luotCu()).filter((e) => {
      if (!e.me || !["done", "skip"].includes(e.status) || daCo2.has(e.id)) return false;
      daCo2.add(e.id);
      return true;
    }), gap = luot2.filter((e) => e.status === "done"), bu = (d.cred || []).filter((c) => c.me).map((c) => ({
      t: c.at,
      k: "c" + c.at,
      ve: /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
        Dong2,
        {
          cls: " mq-cred",
          dau: /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("span", { className: "tag t-grn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_chung39.Icon, { ve: "plus", s: 13 }),
            " ",
            T("hCred", { n: c.n || 1 })
          ] }),
          nho: noi([c.by, Q.when(c.at)]),
          children: c.why ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { children: c.why }) : null
        }
      )
    })), cacLuot = luot2.map((e) => ({ t: e.endAt || e.at, k: "e" + e.id, ve: /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(DongLuot, { e }) })), ds = (loc === "turn" ? cacLuot.concat(bu) : loc === "ask" ? hoi2 : hoi2.concat(cacLuot, bu)).sort((a, b) => b.t - a.t), coLoc = hoi2.length + luot2.length > 0;
    if (!ds.length && !coLoc && !Q.right().ok) return null;
    const tong = gap.reduce((t4, e) => t4 + (+(e.used || 0) || 0), 0), trang = import_app40.A.pager("mq-hist", ds, {
      per: Math.max(3, C().histPer || 5),
      key: loc,
      prev: T("hPrev"),
      next: T("hNext"),
      pageT: T("hPage")
    });
    let cu = "";
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("section", { className: "stack", "data-tour-at": "mq-asks", children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "sec-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("h2", { children: T("hTitle") }),
        coLoc ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "sh-seg mq-h-seg", role: "tablist", "aria-label": T("hTitle"), children: [
          ["all", "hTabAll"],
          ["turn", "hTabTurn"],
          ["ask", "hTabAsk"]
        ].map(([k, chu6]) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("button", { type: "button", role: "tab", "data-mqhtab": k, "aria-selected": loc === k, onClick: (ev) => doiLoc(k, ev.currentTarget), children: T(chu6) }, k)) }) : null
      ] }),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("ul", { className: "card pad mq-hist", "data-pgl": "mq-hist", children: [
          loc === "turn" && gap.length ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("li", { className: "mq-h-sum muted", children: T("hSum", { n: gap.length, m: tong < 6e4 ? T("hUnder1") : Math.round(tong / 6e4) }) }) : null,
          trang.rows.map((x) => {
            const g = nhom(x.t), dau2 = g !== cu;
            cu = g;
            return [
              dau2 ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("li", { className: "mq-hg eyebrow", children: T(g) }, g) : null,
              /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_react22.Fragment, { children: x.ve }, x.k)
            ];
          })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_html26.Html, { h: trang.html })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "card empty", children: /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { className: "muted", children: T(loc === "turn" ? "hTurnEmpty" : loc === "ask" ? "hAskEmpty" : "hEmpty") }) })
    ] });
  }

  // man/hoi-mentor/may.ts
  var import_app41 = __toESM(require_app());
  var H = () => import_app41.A.hoiMentor;
  var esc = import_app41.A.esc;
  var p = (chu6) => `<p class="muted">${esc(chu6)}</p>`;
  var ve2 = () => import_app41.A.rerenderView();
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
          import_app41.A.dialog({ title: T("backTitle"), html: p(T("backText")), ok: T("backOk"), cls: "dlg-sm" });
          return;
        }
        if (L && !["wait", "call", "in"].includes(L.status)) {
          this.roiZoom();
          if (L.lost) return this.baoMat(L);
          const xong = L.status === "done";
          import_app41.A.dialog({
            title: T(xong ? "doneTitle" : "skipTitle"),
            html: p(
              noi(
                [xong && T("nDone", { room: Q.roomLabel(phongCua(L.room)), time: Q.hm(L.endAt || Date.now()) }), L.usedSession && T("nDoneSes"), T("nAgain")],
                " "
              )
            ),
            art: import_app41.A.cam("happy", 72),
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
      if (!e || e.status !== "in") import_app41.A.toastClose("mq-warn");
      else if (!Q.paused(e) && sapHet(e) && this.daNhac !== e.id) {
        this.daNhac = e.id;
        import_app41.A.toast(T("tWarn", { n: C().warnMins || 1 }), { type: "warn", long: true, key: "mq-warn" });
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
      import_app41.A.dialog({
        title: T("lostTitle"),
        html: p(noi([T("lostTurn"), L.usedSession && T("nDoneSes")], " ")),
        art: import_app41.A.cam("think", 72),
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
        import_app41.A.toast(T("lostNoJoin"), { type: "warn", long: true });
        const t4 = document.getElementById("mq-text");
        if (t4) {
          t4.scrollIntoView({ block: "center", behavior: "smooth" });
          t4.focus({ preventScroll: true });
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
      if (to.length) import_app41.A.toast(T("tBig", { s: to.map((f) => f.name).join(", ") }), "warn");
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
      const F = this.F;
      return { skill: F.skill || T("skillAny"), text: F.text.trim() || T("noText"), files: F.files.slice(), want: F.want || "" };
    }
    luuSua() {
      const e = Q.mine(Q.read());
      if (e) Q.edit(e.id, this.cauGui());
      this.sua = false;
      this.xoaNhap();
      import_app41.A.toast(T("tSaved"), "ok");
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
      if (import_app41.A.auth && import_app41.A.auth.guest) return import_app41.A.loginDlg("mentor");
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
      if (import_app41.A.auth && import_app41.A.auth.guest) return import_app41.A.loginDlg("mentor");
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
        Q.sent().then((toi) => toi ? import_app41.A.toast(T("tQueued"), "ok") : H().chuaGui(q));
        ve2();
        const b = document.querySelector(".mq-live"), t4 = b ? b.getBoundingClientRect().top : 60;
        if (t4 < 60) scrollTo({ top: Math.max(0, scrollY + t4 - 84), behavior: "auto" });
      });
    }
    /* Chưa kiểm thì hỏi quyền mic, camera ngay lúc bấm Xếp hàng; mic bị chặn thì nhắc cách bật lại, vẫn cho xếp hàng */
    hoiMic() {
      const D = Q.dev();
      return (D.mic === "ok" || D.mic === "na" ? Promise.resolve(D) : Q.devCheck()).then((R) => {
        if (Q.dev().noti === "") Q.devNoti();
        if (R.mic !== "block" && R.mic !== "none") return true;
        const chan = R.mic === "block";
        return import_app41.A.dialog({
          cls: "dlg-sm",
          art: import_app41.A.cam("think", 64),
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
      import_app41.A.dialog({ title: T("lvTitle"), html: p(T("lvText")), ok: T("lvOk"), cancel: T("stay"), cls: "dlg-sm" }).then((ok) => {
        if (!ok) return;
        Q.leave(e.id);
        ve2();
      });
    }
    ketThuc(e) {
      import_app41.A.dialog({ title: T("endTitle"), html: p(T("endText")), ok: T("endOk"), cancel: T("stay"), cls: "dlg-sm" }).then((ok) => {
        if (!ok) return;
        Q.end(e.id, "self");
        this.roiZoom();
      });
    }
    chuyenPhong(e, phong, khoa) {
      Q.moveRoom(e.id, phong);
      import_app41.A.toast(T(khoa, { room: tenPhongChon(phong) }), "ok");
      ve2();
    }
    hoiChuyenPhong(e) {
      const nut = this.phongChon(Q.read()).filter((o) => o.id !== (e.want || "")).map(
        (o) => `<button class="btn b-o" data-dlg="w:${esc(o.id)}">${esc(noi([o.ten, o.E && (o.E.mins ? T("rWait", { n: o.E.mins }) : T("wNow"))]))}</button>`
      );
      import_app41.A.dialog({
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
      ].map((o) => ({
        ...o,
        E: Q.estimate(d, null, o.id)
      }));
    }
    /* ---------- Câu hỏi đã gửi ---------- */
    hoiNgay(ten) {
      import_app41.A.mentorAsk({ title: ten }).then(ve2);
    }
    suaCau(q) {
      H().hop(T("kEdit"), Q.cur(q).text, false, T("kEditOk")).then((r) => {
        if (!r) return;
        if (r.text.length < 5) return import_app41.A.toast(T("tShort"), "warn");
        Q.editAsk(q.id, r.text);
        import_app41.A.toast(T("tEdited"), "ok");
        ve2();
      });
    }
    /* Chưa gửi được thì mở lại hộp với đúng chữ vừa gõ */
    chuaToi(moLai) {
      import_app41.A.toast(T("tNotSent2"), { type: "warn", key: "mq-notsent" });
      moLai();
    }
    boSung(q, chu6 = "") {
      H().hop(T("kAdd"), chu6, true, T("kAddOk")).then((r) => {
        if (!r || !r.text && !r.files.length) return;
        Q.addTo(q.id, r.text, r.files);
        Q.sent().then((ok) => ok ? import_app41.A.toast(T("tAdded"), "ok") : this.chuaToi(() => this.boSung(q, r.text)));
        ve2();
      });
    }
    /* Chưa có gói Mentor trả phí: Hỏi thêm tính vào số câu hỏi thử */
    hoiThem(q, chu6 = "") {
      const thu = !Q.right().text, con = Q.freeLeft();
      if (thu && con <= 0) {
        import_app41.A.dialog({ title: T("kMore"), cls: "dlg-sm", html: p(T("kMoreOut")), ok: T("bShop"), cancel: T("fCancel") }).then((ok) => {
          if (ok) import_app41.A.showShop("mentor");
        });
        return;
      }
      H().hop(T("kMore"), chu6, true, T("kMoreOk"), thu ? T("kMoreTrial", { n: con }) : "").then((r) => {
        if (!r) return;
        if (r.text.length < 5) return import_app41.A.toast(T("tShort"), "warn");
        Q.followUp(q.id, r.text, r.files, thu);
        if (thu) Q.useFree();
        Q.sent().then((ok) => {
          if (ok) return import_app41.A.toast(T("tMore"), "ok");
          if (thu) Q.backFree();
          this.chuaToi(() => this.hoiThem(q, r.text));
        });
        ve2();
      });
    }
    rutCau(q) {
      const m = (q.more || []).slice(-1)[0], them = !!m && !m.answer, thu = them ? m.trial : q.trial;
      import_app41.A.dialog({
        title: T("offTitle"),
        html: p(noi([T(them ? "offMore" : "offText"), thu && T("offTrial")], " ")),
        ok: T("offOk"),
        cancel: T("offKeep"),
        cls: "dlg-sm"
      }).then((ok) => {
        if (!ok) return;
        Q.withdraw(q.id);
        Q.sent().then((toi) => import_app41.A.toast(T(toi ? "tOff" : "tNotOff"), toi ? "ok" : { type: "warn" }));
        ve2();
      });
    }
    /* ---------- Bản mẫu ---------- */
    mauNguoiSau() {
      const d = Q.read(), ban = d.list.filter((x) => ["in", "call"].includes(x.status) && !x.me).sort((x, y) => (x.inAt || x.callAt || 0) - (y.inAt || y.callAt || 0))[0], trong = Q.rooms().find((r2) => !d.list.some((x) => x.room === r2.id && ["in", "call"].includes(x.status))), r = trong ? trong.id : ban && ban.room;
      if (r) Q.finishRoom(r, true);
      else import_app41.A.toast(T("demoBusy"), "info");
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
  var import_app42 = __toESM(require_app());
  var import_chung42 = __toESM(require_chung());
  var import_jsx_runtime36 = __toESM(require_jsx_runtime());
  var Nhan = ({ mau, dongHo, chu: chu6 }) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("span", { className: "tag " + mau, children: [
    dongHo ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "clock", s: 14 }),
      " "
    ] }) : null,
    T(chu6)
  ] });
  function DongTrangThai() {
    const S = Q.nowSlot();
    if (C().on === false)
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-gray", chu: "stPaused" }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "muted", children: T("stPausedText") })
      ] });
    const e = Q.mine(Q.read(false));
    if (S && e && ["wait", "call", "in"].includes(e.status)) {
      if (e.status === "wait" && Q.fixing(e)) return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-amb", dongHo: true, chu: "stFix" });
      return dangNghi(e.status === "wait" ? e.want : "-") ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-amb", dongHo: true, chu: "stBreak" }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-grn mq-pulse", chu: "stOn" });
    }
    if (S && dangNghi())
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-amb", dongHo: true, chu: "stBreak" }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "muted", children: T("stBreakS") })
      ] });
    const R = Q.right();
    if (S)
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-grn mq-pulse", chu: "stOn" }),
        Q.late("") || !R.ok ? null : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "muted", children: T("stLive") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Nhan, { mau: "t-amb", dongHo: true, chu: "stOff" }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "muted", children: R.text || Q.freeLeft() > 0 ? T("stReopen") : R.ok ? T("stNone") : "" })
    ] });
  }
  function PhongDong({ m, e }) {
    const mo2 = Q.rooms().filter(Q.roomOpen);
    if (!mo2.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: T("wShut", { room: tenPhongChon(e.want) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        mo2.map((r) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("button", { type: "button", className: "btn b-r btn-sm", "data-mqa": "shutgo", "data-room": r.id, onClick: () => m.chuyenPhong(e, r.id, "tShutGo"), children: T("bShutGo", { room: Q.roomLabel(r) }) }, r.id)),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("button", { type: "button", className: "btn b-o btn-sm", "data-mqa": "reask", onClick: () => m.hoiNgay(T("qxBtn")), children: T("qxBtn") })
      ] })
    ] });
  }
  function DangCho({ m, d, e }) {
    const E = Q.estimate(d, e.id) || { pos: 1, mins: 0 }, truoc = Math.max(0, (E.pos || 1) - 1), suCo = Q.fixing(e);
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("article", { className: "mq-rc on mq-mywait", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-mw-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Be, { mood: "hi", s: 56 }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: T("wlTitle") })
      ] }),
      Q.shut(e) ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(PhongDong, { m, e }) : null,
      suCo ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: T("wlFix") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("dl", { className: "mq-rc-m", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dt", { children: T("wlAhead") }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dd", { "data-mq-ahead": "", children: truoc ? T("wlAheadV", { n: truoc }) : T("wlAhead0") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dt", { children: T("wlEta") }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dd", { "data-mq-eta": "", children: suCo ? T("wlEtaFix") : E.mins ? T("wlEtaV", { n: E.mins }) : T(dangNghi(e.want) ? "rEtaPause" : "wlEta0") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("p", { className: "mq-mw-tip", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "volume", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: T(dienThoai() ? "wlTipM" : "wlTip") })
      ] })
    ] });
  }
  function DangGap({ e }) {
    var _a;
    const ai = ((_a = Q.liveBy(e.room)) == null ? void 0 : _a.by) || "Mentor", trong = e.status === "in";
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("article", { className: "mq-rc on mq-myin", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "mq-rc-av live", "aria-hidden": "true", children: chuCai(ai) }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-mi-t", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: T(trong ? "wiTitle" : "wcTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: T("wiWith", { who: ai, room: Q.roomLabel(phongCua(e.room)) }) })
      ] }),
      trong ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-mi-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: T("wiLeft") }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { "data-mq-myleft": "", children: mmss2(Q.turnLeft(e)) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "tag t-amb", children: T("wcTag") })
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
    const [mau, chu6] = !open ? ["t-gray", T("rLiveTag")] : nghi ? ["t-amb", T("rPause")] : !x ? ["t-grn", T("rFree")] : x.status === "call" ? ["t-amb", T(x.me ? "rCallMe" : "rCall")] : ["t-red", x.me ? T("rBusyMe") : T("rBusy", { n: Math.max(1, Math.ceil((x.inAt + Q.turnMs() - Date.now()) / 6e4)) })];
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("article", { className: "mq-rc" + (open ? " on" : "") + (r.img ? " has-pic" : ""), children: [
      r.img ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("img", { className: "mq-rc-pic" + (open ? "" : " off"), src: r.img, alt: "", loading: "lazy", "aria-hidden": "true" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-rc-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "mq-rc-av" + (L ? " live" : ""), "aria-hidden": "true", children: L ? chuCai(L.by) : soPhong(r) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-rc-id", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: L ? L.by : Q.roomLabel(r) }),
          L ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: Q.roomLabel(r) }) : open ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: T("rOnline") }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: `tag ${mau} mq-rc-st`, children: chu6 }),
      open ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("dl", { className: "mq-rc-m", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dt", { children: T("rEta") }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dd", { children: nghi ? T("rEtaPause") : mins ? T("rEtaMin", { n: mins }) : T("rEtaNow") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dt", { children: T("rPickL") }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("dd", { children: wait ? T("rPickV", { n: wait }) : T("rPickV0") })
          ] })
        ] }),
        xepDuoc ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
          "button",
          {
            type: "button",
            className: `btn btn-sm ${nhieu ? "b-o" : "b-r"} mq-rc-go`,
            "data-mqwant": nhieu ? r.id : "",
            "data-mqgo": "1",
            onClick: () => {
              m.F.want = nhieu ? r.id : "";
              m.xepHang();
              import_app42.A.rerenderView();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "video", s: 15 }),
              " ",
              T("rGo")
            ]
          }
        ) : null
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted mq-rc-off", children: T("rClosed") })
    ] });
  }
  function CacPhong({ m }) {
    useMoiGiay();
    const d = Q.read(false), e = Q.mine(d);
    if (e && e.status === "wait" && !m.sua) return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DangCho, { m, d, e });
    if (e && (e.status === "in" || e.status === "call") && e.room) return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DangGap, { e });
    const mo2 = !!Q.nowSlot(), cho = d.list.filter((x) => x.status === "wait"), ds = Q.roomStats(d), nhieu = ds.length > 1, chung = mo2 ? Q.estimate(d, null, "") : null, xepDuoc = mo2 && !!Q.right().ok && !e && !m.sua && C().on !== false;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(ThePhong, { m, d, ...x, nhieu, xepDuoc }, x.r.id)),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("article", { className: "mq-rc mq-qc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mq-qc-n" + (mo2 ? "" : " off"), children: [
          mo2 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: cho.length }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("i", { className: "mq-qc-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "users", s: 22 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: T(mo2 ? "qLabel" : "qClosed") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "mq-qc-h muted", children: T("qHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("ul", { className: "mq-qc-l", children: [
          mo2 && nhieu ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "users", s: 15 }),
            " ",
            T("qAny", { n: cho.filter((x) => !x.want).length }) + (chung ? " · " + (chung.mins ? T("rWait", { n: chung.mins }) : T("wNow")) : "")
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung42.Icon, { ve: "clock", s: 15 }),
            " ",
            T("qTurn", { n: C().turnMins || 5 })
          ] })
        ] })
      ] })
    ] });
  }

  // man/hoi-mentor/The.tsx
  var import_app44 = __toESM(require_app());
  var import_chung46 = __toESM(require_chung());

  // man/hoi-mentor/OCauHoi.tsx
  var import_react23 = __toESM(require_react());
  var import_app43 = __toESM(require_app());
  var import_chung44 = __toESM(require_chung());
  var import_html27 = __toESM(require_html());
  var import_man25 = __toESM(require_man());
  var import_jsx_runtime37 = __toESM(require_jsx_runtime());
  var kb = (n) => n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  function ChonPhong({ m }) {
    useMoiGiay();
    if (Q.rooms().filter(Q.roomOpen).length < 2) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("span", { className: "mq-lb", id: "mq-rm-l", children: [
        T("wLabel"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { className: "muted", children: T("wHint") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "filters mq-sk", role: "group", "aria-labelledby": "mq-rm-l", "data-tour-at": "mq-room", children: m.phongChon(Q.read(false)).map((o) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
        "button",
        {
          type: "button",
          "data-mqwant": o.id,
          "aria-pressed": (m.F.want || "") === o.id,
          onClick: (ev) => {
            m.F.want = o.id;
            m.luu();
            (0, import_man25.veLai)(ev.currentTarget);
          },
          children: [
            o.ten,
            o.E ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { children: "· " + (o.E.mins ? T("wAbout", { n: o.E.mins }) : T("wNow")) })
            ] }) : null
          ]
        },
        o.id
      )) })
    ] });
  }
  function DongY({ m }) {
    const [vuaTich, dat] = (0, import_react23.useState)(false), co = Q.consent(), thieu = m.thieuDongY && !co;
    if (co && !vuaTich) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("label", { className: "er-chk mq-consent" + (thieu ? " er-bad" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("span", { children: [
          T("cAgree"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("a", { href: T("cPolicyUrl"), target: "_blank", rel: "noopener", children: T("cPolicy") })
        ] })
      ] }),
      thieu ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "mq-err mq-cneed", id: "mq-cneed", role: "alert", children: T("cNeed") }) : null
    ] });
  }
  var DongMic = () => /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html27.Html, { h: Q.devBox({ tour: "mq-dev", act: (k) => `data-mqa="${{ allow: "devAllow", check: "devCheck", noti: "devNoti" }[k]}"` }) });
  function ODangGo({ m, truc }) {
    const F = m.F, ve3 = (0, import_react23.useReducer)((n) => n + 1, 0)[1];
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("label", { htmlFor: "mq-text", children: T(truc ? "fTextLive" : "fText") }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        "textarea",
        {
          id: "mq-text",
          "data-mq": "text",
          rows: 3,
          maxLength: 800,
          placeholder: C().askPh || "",
          value: F.text,
          onChange: (ev) => {
            F.text = ev.target.value;
            m.mo = true;
            m.luu();
            ve3();
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mq-att", children: [
        F.files.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("span", { className: "mq-file", children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "clip", s: 13 }),
          " ",
          f.name,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { className: "muted", children: kb(f.size) }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            "button",
            {
              type: "button",
              className: "ib mq-fx",
              "data-mqrm": i,
              "aria-label": "Bỏ tệp " + f.name,
              onClick: (ev) => {
                F.files.splice(i, 1);
                m.mo = true;
                m.luu();
                (0, import_man25.veLai)(ev.currentTarget);
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "x", s: 14 })
            }
          )
        ] }, i + f.name)),
        F.files.length < 3 ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("label", { className: "btn btn-sm b-o mq-pick", title: T("fFilesHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "clip", s: 16 }),
          " ",
          T("fPick"),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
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
                import_app43.A.rerenderView();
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
      return T("fUnl", { goi: import_app43.A.mentorGoi(R.M.unl), n: R.M.uLeft }) + (R.left > 0 && R.M.nextExp ? " " + T("fUnlDay", { n: R.left, ngay: import_app43.A.fmtDate(R.M.nextExp) }) : "");
    return T((import_app43.A.store.get().mentor || {}).day === Q.today() ? "fUsed" : "fFirst", { n: R.left });
  }
  function OCauHoi({ m, truc }) {
    const F = m.F, mo2 = m.oMo, kn = C().skills || [], tru = truVao(truc);
    const lam = (f) => (ev) => {
      f();
      (0, import_man25.veLai)(ev.currentTarget);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "stack mq-form", children: [
      C().askSkill && kn.length ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "mq-lb", id: "mq-sk-l", children: T("fSkill") }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "filters mq-sk", role: "group", "aria-labelledby": "mq-sk-l", children: kn.map((s) => /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          "button",
          {
            type: "button",
            "data-mqsk": s,
            "aria-pressed": F.skill === s,
            onClick: lam(() => {
              F.skill = s;
              m.loi = "";
              m.luu();
            }),
            children: s
          },
          s
        )) })
      ] }) : null,
      truc && !m.sua ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ChonPhong, { m }) : null,
      mo2 ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ODangGo, { m, truc }) : truc ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "mq-qx-l", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-mqa": "qOpen", onClick: () => m.moO(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "plus", s: 15 }),
        " ",
        T("qxLive")
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mq-qx", "data-tour-at": "mq-qx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "mq-qx-i", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "chat", s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: T("qxAsk") }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { className: "muted", children: T("qxHint") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { type: "button", className: "btn b-r", "data-mqa": "qOpen", onClick: () => m.moO(), children: T("qxBtn") })
      ] }),
      truc && !m.sua ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongMic, {}) : null,
      m.loi ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "mq-err", role: "alert", children: m.loi }) : null,
      !truc && !mo2 ? tru ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "muted mq-use", children: tru }) : null : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
        m.sua ? null : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongY, { m }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "row mq-go", children: [
          tru ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "muted mq-use", children: tru }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", {}),
          m.sua ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("span", { className: "row", style: { gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { className: "btn b-o", "data-mqa": "cancelEdit", onClick: lam(() => m.boSua()), children: T("fCancel") }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { className: "btn b-r", "data-mqa": "saveEdit", onClick: lam(() => m.luuSua()), children: T("fSave") })
          ] }) : truc ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { className: "btn b-r", "data-mqa": "join", onClick: lam(() => m.xepHang()), children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "users", s: 18 }),
            " ",
            T("fJoin"),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { "data-mq-jest": "", children: F.want ? " · " + tenPhongChon(F.want) : Q.rooms().filter(Q.roomOpen).length > 1 ? " · " + T("fJoinAny") : "" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { className: "btn b-r", "data-mqa": "ask", onClick: lam(() => m.nhan()), children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_chung44.Icon, { ve: "chat", s: 18 }),
            " ",
            T(Q.right().text ? "fAsk" : "bTrial")
          ] })
        ] })
      ] })
    ] });
  }

  // man/hoi-mentor/The.tsx
  var import_jsx_runtime38 = __toESM(require_jsx_runtime());
  var Bao = ({ ve: ve3 = "clock", tot: tot2, nut, children }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "mq-warn" + (tot2 ? " ok" : ""), role: tot2 ? void 0 : "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: ve3, s: 16 }),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { children }),
    nut
  ] });
  function LuotVuaXong({ m, d }) {
    const L = Q.lastMine(d);
    if (!L || ["wait", "call", "in"].includes(L.status) || Date.now() - (L.endAt || 0) > 2 * 36e5) return null;
    const xepLai = /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-mqa": "requeue", onClick: () => m.xepLai(L), children: T("lostBtn") });
    if (L.status === "done" && L.lost)
      return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Bao, { ve: "bell", nut: xepLai, children: noi([T("lostTitle") + ".", L.usedSession && T("nDoneSes")], " ") });
    if (L.status === "done")
      return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "mup-ok mq-note-ok", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "check", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { children: noi(
          [
            T("nDone", { room: Q.roomLabel(phongCua(L.room)), time: Q.hm(L.endAt) }),
            L.usedSession && T("nDoneSes"),
            L.endWhy === "time" && T("nTime"),
            T("nAgain")
          ],
          " "
        ) })
      ] });
    if (L.status === "skip") return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Bao, { ve: "bell", children: L.endWhy === "nocall" ? T("nNoCall", { n: C().maxCalls || 2 }) : T("nSkip") });
    if (L.endWhy !== "closed") return null;
    const S = Q.nowSlot(), trong = Q.noQ(L.text), R = Q.right(), gap = S && R.ok && !Q.late("");
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
      Bao,
      {
        nut: gap ? xepLai : trong && S && (R.text || Q.freeLeft() > 0) ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-mqa": "reask", onClick: () => m.hoiNgay(T("qxBtn")), children: T("qxBtn") }) : null,
        children: T(trong ? gap ? "nBackOpen" : "nClosedNo" : "nClosed", { next: Q.askTxt(trong ? void 0 : L.endAt) })
      }
    );
  }
  var NutMua = ({ chinh }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { className: "btn " + (chinh ? "b-r" : "b-o"), "data-shop": "mentor", children: T("bShop") });
  function ChuaCoGoi({ m, R }) {
    const thu = Q.freeLeft(), qua = R.gift && R.ok, nutThu = (chinh) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("button", { className: "btn " + (chinh ? "b-r" : "b-o"), "data-mqa": "try", onClick: () => m.hoiNgay(T("bTry")), children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "chat", s: chinh ? 18 : 16 }),
      " ",
      T("bTry")
    ] }), cachMua = () => T("nrHow", { han: import_app44.A.MENTOR_VALID });
    if (!R.pend && !qua)
      return thu > 0 ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
        import_chung46.MoDau,
        {
          tour: "mq-main",
          ten: T("hzTry", { n: thu }),
          phu: T(Q.nowSlot() ? "hzTryS" : "hzTryOff", { next: Q.askTxt() }),
          nut: /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
            nutThu(true),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutMua, {})
          ] })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.MoDau, { tour: "mq-main", mood: "think", tren: T("eyebrow"), ten: T("nrTitle"), phu: cachMua(), nut: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutMua, { chinh: true }) });
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card empty mq-buy", "data-tour-at": "mq-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Be, { mood: "think", s: 80 }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { children: T(qua ? "grTitle" : "nrTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: R.pend ? T("nrPend", { n: R.pend }) : T("grText", { n: R.left }) }),
      R.pend ? null : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: thu > 0 ? T("nrFree", { n: thu }) : T("nrFreeOut") }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8, flexWrap: "wrap" }, children: [
        !R.pend && thu > 0 ? nutThu(false) : null,
        R.pend ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { className: "btn b-r", "data-mentorstart": "", children: T("bStart") }) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutMua, { chinh: true })
      ] })
    ] });
  }
  var NutRoi = ({ m, e, nho: nho3 }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { className: "btn b-o" + (nho3 ? " btn-sm" : ""), "data-mqa": "leave", onClick: () => m.roiHang(e), children: T("bLeave") });
  function DangXepHang({ m, d, e }) {
    if (m.sua)
      return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad stack", "data-tour-at": "mq-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { children: T("hEdit") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(OCauHoi, { m, truc: true })
      ] });
    const S = Q.nowSlot(), E = Q.estimate(d, e.id), kemPhong = Q.rooms().length > 1 && !Q.shut(e);
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad stack mq-wait", "data-tour-at": "mq-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: T("wHow", { s: C().callSecs || 30, n: C().maxCalls || 2 }) }),
      e.back ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Bao, { ve: "check", tot: true, children: T("wBack") }) : null,
      S && (Q.lateMine(d, e) || (E ? E.start : Date.now()) > S.end) ? /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "mq-warn", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { children: T("wLate", { time: Q.hm(S.end), next: Q.nextTxt() }) })
      ] }) : null,
      kemPhong ? /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("p", { className: "mq-wantnow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "video", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(CauDam, { khoa: "wRoom", o: "room", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("b", { children: tenPhongChon(e.want) }) }),
          e.moved ? " · " + T("wMoved") : null
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "mq-q", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NoiDungHoi, { e }) }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DongMic, {}),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(
          "button",
          {
            className: "btn b-o btn-sm",
            "data-mqa": "edit",
            onClick: () => {
              m.batSua(e);
              import_app44.A.rerenderView();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "pen", s: 16 }),
              " ",
              T("bEditQ")
            ]
          }
        ),
        kemPhong && !e.moved ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { className: "btn b-o btn-sm", "data-mqa": "move", "data-tour-at": "mq-move", onClick: () => m.hoiChuyenPhong(e), children: T("bMove") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutRoi, { m, e, nho: true })
      ] })
    ] });
  }
  var LoiZoom = () => Z.loi ? /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "mq-dev bad", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "videoOff", s: 16 }),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("span", { children: [
      T("zErr"),
      Z.loi !== "-" ? /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("small", { className: "muted", children: `(${Z.loi})` })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("br", {}),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("small", { children: T("zErrTip") })
    ] })
  ] }) : null;
  var NutVao = ({ m, e, chu: chu6 }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("button", { className: "btn b-r", "data-mqa": "enter", disabled: Z.dangMo, onClick: () => m.vaoPhong(e), children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Icon, { ve: "video", s: 18 }),
    " ",
    T(Z.dangMo ? "cOpening" : Z.loi ? "zRetry" : chu6)
  ] });
  var DemGoi = ({ e }) => {
    useMoiGiay();
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("b", { "data-mq-cd": "", children: Math.max(0, Math.ceil(((C().callSecs || 30) * 1e3 - (Date.now() - e.callAt)) / 1e3)) });
  };
  function DenLuot({ m, e }) {
    const lan = C().maxCalls || 2;
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad stack mq-call", "data-tour-at": "mq-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "v-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Be, { mood: "combo", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "eyebrow", children: T("cEyebrow", { n: e.calls, m: lan }) }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { children: T("cTitle", { room: Q.roomLabel(phongCua(e.room)) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(CauDam, { khoa: "cText", o: "s", v: { n: lan }, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DemGoi, { e }) }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(LoiZoom, {}),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutVao, { m, e, chu: "cEnter" }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutRoi, { m, e })
      ] })
    ] });
  }
  function VaoLai({ m, e }) {
    const trong = Q.noQ(e.text) && !(e.files || []).length && !(e.ctx && (e.ctx.where || e.ctx.q)) && (!e.skill || e.skill === T("skillAny"));
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad stack mq-call", "data-tour-at": "mq-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "v-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Be, { mood: "combo", s: 72 }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "eyebrow", children: T("zLinkEyebrow", { room: Q.roomLabel(phongCua(e.room)) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { children: T("zLinkTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: T("zLinkText") }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DongHoLuot, { e, nhat: true })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(LoiZoom, {}),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NutVao, { m, e, chu: "zReopen" }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { className: "btn b-o", "data-mqa": "end", onClick: () => m.ketThuc(e), children: T("zDone") })
        ] })
      ] }),
      trong ? null : /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad mq-q", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "eyebrow", children: T("qSent") }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(NoiDungHoi, { e, trong: "qNoneH" })
      ] })
    ] });
  }
  function TheChinh({ m, d }) {
    const R = Q.right(), e = Q.mine(d), S = Q.nowSlot();
    if (C().on === false)
      return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card empty", "data-tour-at": "mq-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_chung46.Be, { mood: "sad", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: T("pausedMain", { btn: C().qBtn || "" }) })
      ] });
    if (e && (Z.trong ? e.status !== "wait" : e.status === "in" && !Q.api())) return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(TrongPhong, { m, e });
    if (e && e.status === "in") return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(VaoLai, { m, e });
    if (e && e.status === "call") return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DenLuot, { m, e });
    if (e) return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DangXepHang, { m, d, e });
    if (!R.ok || !S && !R.text)
      return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(LuotVuaXong, { m, d }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(ChuaCoGoi, { m, R })
      ] });
    const muon = S ? Q.late(m.F.want || "") : null, truc = !!S && !muon, chiNhac = !!muon && !R.text;
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(LuotVuaXong, { m, d }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad stack", "data-tour-at": "mq-main", children: [
        chiNhac ? null : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { children: T(truc ? "hJoin" : "hAsk") }) }),
        muon ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Bao, { children: T("lateNo", { next: muon.next }) }) : null,
        truc || muon || !m.oMo ? null : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", children: C().offText || "" }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(OCauHoi, { m, truc })
      ] })
    ] });
  }

  // man/hoi-mentor/HoiMentor.tsx
  var import_jsx_runtime39 = __toESM(require_jsx_runtime());
  function DangTai() {
    const [thu, dat] = (0, import_react24.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("section", { className: "card empty mq-load", "data-tour-at": "mq-status", "aria-busy": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_chung48.Be, { mood: "think", s: 72 }),
      Q.offline() ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("h2", { children: T("offT") }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("p", { className: "muted", role: "status", children: T("offS") }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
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
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("p", { className: "muted", children: T("loading") })
    ] });
  }
  function DauTrangMentor({ mo: mo2 }) {
    const M = import_app45.A.mentor ? import_app45.A.mentor() : null;
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("section", { className: "card pad stack mq-head", "data-tour-at": "mq-status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "v-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_chung48.Be, { mood: "hi", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("div", { className: "eyebrow", children: T("eyebrow") }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("h2", { style: { fontSize: 24 }, children: T("title") }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("p", { className: "muted" + (mo2 ? " mq-gon" : ""), children: C().intro || "" }),
          import_app45.A.xemVideo ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_html28.Html, { h: import_app45.A.xemVideo("hoi-mentor", "vdMentor") }) : null
        ] })
      ] }),
      import_app45.A.mentorLimits && M && (M.total || M.unl || M.pend) ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "mq-pk", "data-tour-at": "mq-pk", children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("span", { className: "mq-pk-l", children: T("pkTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_html28.Html, { h: import_app45.A.mentorLimits() }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("button", { className: "mq-pk-buy", "data-shop": "mentor", children: T("pkBuy") })
      ] }) : null
    ] });
  }
  function CachDung() {
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("details", { className: "card pad mq-how", children: [
      /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("b", { children: T("howTitle") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("ol", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("li", { children: T("how1") }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("li", { children: T("how2") + (Q.rooms().length > 1 ? " " + T("how2b") : "") }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("li", { children: T("how3", { s: C().callSecs || 30, n: C().maxCalls || 2 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("li", { children: T("how4", { n: C().turnMins || 5 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("li", { children: T("how5") })
      ] }),
      Q.consent() ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("p", { className: "muted mq-cwhen", children: [
        T("cWhen", { d: import_app45.A.fmtDate(Q.consentGet().at) }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
          "button",
          {
            type: "button",
            className: "btn btn-sm b-o",
            "data-mqa": "cOff",
            onClick: (ev) => {
              Q.consentSet(false);
              import_app45.A.toast(T("cOffDone"), "ok");
              (0, import_man26.veLai)(ev.currentTarget);
            },
            children: T("cOff")
          }
        )
      ] }) : null
    ] });
  }
  function BanMau({ m }) {
    if (!Q.isDemo() || Q.api()) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("section", { className: "card pad mq-demo", children: [
      /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("div", { className: "eyebrow", children: T("demoTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "row", style: { gap: 10, justifyContent: "flex-start", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("div", { className: "seg", role: "group", "aria-label": "Giờ trực", children: [
          ["", "demoReal"],
          ["open", "demoOpen"],
          ["closed", "demoClosed"]
        ].map(([k, chu6]) => /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
          "button",
          {
            type: "button",
            "data-mqforce": k,
            "aria-pressed": Q.forced() === k,
            onClick: (ev) => {
              Q.setForce(k);
              Q.read();
              (0, import_man26.veLai)(ev.currentTarget);
            },
            children: T(chu6)
          },
          k
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
          "button",
          {
            className: "btn btn-sm b-o",
            "data-mqa": "demoNext",
            onClick: (ev) => {
              m.mauNguoiSau();
              (0, import_man26.veLai)(ev.currentTarget);
            },
            children: T("demoNext")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
          "button",
          {
            className: "btn btn-sm b-o",
            "data-mqa": "demoReset",
            onClick: (ev) => {
              m.mauLamLai();
              (0, import_man26.veLai)(ev.currentTarget);
            },
            children: T("demoReset")
          }
        )
      ] })
    ] });
  }
  function HoiMentor() {
    (0, import_man26.useDuLieu)();
    const [m] = (0, import_react24.useState)(() => new MayMentor()), [loc, datLoc] = (0, import_react24.useState)("all"), giuCho = (0, import_man26.useGiuCho)(), bao2 = (0, import_react24.useRef)(""), d = Q.read(), e = Q.mine(d);
    (0, import_man26.useChan)(e && e.status === "in" ? T("guardIn") : null);
    (0, import_react24.useEffect)(() => {
      guiLaiGhiChu();
      return m.vao();
    }, []);
    (0, import_man26.useNghe)("click", (ev) => {
      const b = ev.target.closest('[data-mqa^="dev"]');
      if (!b) return;
      const k = b.dataset.mqa;
      (k === "devNoti" ? Q.devNoti() : k === "devAllow" ? Q.devCheck().then(() => Q.devNoti()) : Q.devCheck()).then(() => import_app45.A.rerenderView());
    });
    const cua = d.asks.filter((a) => a.me), moi = cua.filter((a) => a.status === "ans" && !a.seen).length;
    if (moi) bao2.current = "Ans";
    else if (bao2.current !== "Ans") bao2.current = cua.some(Q.askLate) ? "Late" : "";
    (0, import_react24.useLayoutEffect)(() => m.daVe(d));
    const dangTai = Q.loading();
    (0, import_react24.useEffect)(() => {
      if (moi && !dangTai) Q.seenAll();
    });
    if (dangTai) return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(DangTai, {});
    const khach = !!(import_app45.A.auth && import_app45.A.auth.guest), R = Q.right(), mo2 = !!Q.nowSlot(), phongSau = !e && (!mo2 || !R.ok), boDau = phongSau && !khach && C().on !== false && !R.ok && !R.pend, phong = /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("div", { className: "mq-rooms", id: "mq-rooms", "data-tour-at": "mq-rooms", children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(CacPhong, { m }) }), khoiPhong = /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("section", { className: "card pad stack mq-live", children: [
      /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "mq-live-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("h2", { children: T("liveTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("div", { className: "mq-now", children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(DongTrangThai, {}) })
      ] }),
      Q.stale() ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "mq-warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_chung48.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("span", { children: T("netOld") })
      ] }) : null,
      phongSau && !mo2 ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("details", { className: "mq-off", children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("summary", { children: T("roomsShow") }),
        phong
      ] }) : phong
    ] }, "phong"), the = /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(TheChinh, { m, d }, "the"), xuongCauHoi = () => {
      if (loc === "turn") datLoc("ask");
      const s = document.querySelector('[data-tour-at="mq-asks"]');
      if (s)
        scrollTo({
          top: Math.max(0, scrollY + s.getBoundingClientRect().top - 84),
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
      boDau ? null : /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(DauTrangMentor, { mo: mo2 }),
      khach ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_html28.Html, { h: import_app45.A.loginWall("Hỏi Mentor", "mentor").html() }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(CachDung, {})
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
        bao2.current ? /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "card mq-nb", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("span", { className: "mq-nb-i", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_chung48.Icon, { ve: "chat", s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("b", { children: T("note" + bao2.current) }),
          /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-mqa": "toAsks", onClick: xuongCauHoi, children: T("note" + bao2.current + "Go") })
        ] }) : null,
        phongSau ? [the, khoiPhong] : [khoiPhong, the],
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(LichSu2, { m, d, loc, doiLoc: (k, nut) => giuCho(nut, () => datLoc(k)) }),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(CachDung, {}),
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(BanMau, { m })
      ] })
    ] });
  }
  (0, import_man26.dangKy)("mentor", () => ({ title: T("title"), edit: () => "#/khung-gio-mentor", than: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(HoiMentor, {}) }));
})();
