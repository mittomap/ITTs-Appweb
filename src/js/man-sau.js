/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Các màn viết bằng React còn lại, mã nguồn: next/man/sau.ts · dấu e38b9b46d6dd6fb4 */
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
  function AnhBia({ t }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { className: "vt-cover", viewBox: "0 0 400 190", preserveAspectRatio: "xMidYMid slice", role: "img", "aria-label": "Ảnh bìa topic " + t.name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("linearGradient", { id: "g-" + t.id, x1: "0", y1: "0", x2: "1", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "0", stopColor: t.c1 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "1", stopColor: t.c2 })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { width: "400", height: "190", fill: `url(#g-${t.id})` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "340", cy: "30", r: "70", fill: "#fff", opacity: ".45" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "40", cy: "180", r: "60", fill: "#fff", opacity: ".4" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "150", y: "120", width: "120", height: "120", rx: "30", fill: "#fff", opacity: ".35", transform: "rotate(18 210 180)" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: "95", y: "128", fontSize: "74", textAnchor: "middle", children: t.art[0] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: "210", y: "112", fontSize: "88", textAnchor: "middle", children: t.art[1] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: "315", y: "138", fontSize: "62", textAnchor: "middle", children: t.art[2] })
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
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.LocDoKho, { ds: import_app2.A.VTOPICS, muc: (t) => t.level, dang: loc, doi: (k, nut) => giu(nut, () => setLoc(locNho = k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "vt-grid", children: import_app2.A.VTOPICS.map((t, i) => {
        if (!import_app2.A.diffOk(loc, t.level)) return null;
        const n = t.words.filter((w) => so()[w[0]]).length, N = t.words.length, khoa = import_app2.A.modLocked("vocab", i);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "vt-card" + (khoa ? " locked" : ""), href: "#/module/tu-vung/" + t.id, "data-buymod": khoa ? "vocab" : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-img", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AnhBia, { t }),
            khoa ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "vt-lock", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "lock", s: 14 }),
              " Mua để mở"
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: t.name }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: t.vi }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "vt-prog", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "vt-bar", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { style: { width: Math.round(n / N * 100) + "%" } }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: `${n}/${N}` })
            ] })
          ] })
        ] }, t.id);
      }) })
    ] });
  }
  function MotTopic({ t }) {
    const ve = (0, import_man2.useDuLieu)(), giu = (0, import_man2.useGiuCho)(), S = so(), n = t.words.filter((w) => S[w[0]]).length, du = n === t.words.length, nhanDu = du ? "Bỏ tất cả khỏi sổ tay" : "Thêm tất cả vào sổ tay";
    const doi = (w, nut) => {
      const K = so();
      if (K[w]) delete K[w];
      else {
        K[w] = t.id;
        import_app2.A.toast(`Đã thêm "${w}" vào sổ tay`);
      }
      import_app2.A.store.save();
      giu(nut, ve);
    };
    const doiHet = (nut) => {
      const K = so();
      t.words.forEach((w) => {
        if (du) delete K[w[0]];
        else K[w[0]] = t.id;
      });
      import_app2.A.store.save();
      import_app2.A.toast(du ? "Đã bỏ cả topic khỏi sổ tay" : `Đã thêm ${t.words.length} từ vào sổ tay`);
      giu(nut, ve);
    };
    const trong = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "muted", children: "–" });
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_chung2.DauTrang,
        {
          dau: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "vt-hd", children: t.words[0][3] }),
          ten: t.name,
          phu: `${t.vi} · ${t.words.length} từ · Đã lưu ${n}/${t.words.length} vào sổ tay`,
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
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: t.words.map(([w, loai, ipa, hinh, en, vi, muc, trai, dong, vd]) => {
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
    let t = id ? import_app2.A.vtopic(id) : void 0;
    if (id && !t) return null;
    if (t && import_app2.A.modLocked("vocab", import_app2.A.VTOPICS.indexOf(t))) {
      import_app2.A.lockedLink("vocab");
      t = void 0;
    }
    return t ? { title: "Topic " + t.name, crumb: ["#/module/tu-vung", "Bộ sưu tập từ vựng"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MotTopic, { t }) } : { title: "Bộ sưu tập từ vựng", crumb: ["#/module", "Module khác"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DanhSach, {}) };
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
    const ve = (0, import_man3.useDuLieu)(), giu = (0, import_man3.useGiuCho)(), [N] = (0, import_react2.useState)(nho);
    const [loc, setLoc] = (0, import_react2.useState)(N.filter || "all"), [tu, setTu] = (0, import_react2.useState)(N.src || "all"), [xem, setXem] = (0, import_react2.useState)(N.mode || "list"), [so2, setSo] = (0, import_react2.useState)(N.idx || 0), [tim, setTim] = (0, import_react2.useState)(""), [lat, setLat] = (0, import_react2.useState)(false);
    (0, import_react2.useEffect)(() => {
      sessionStorage.setItem(KHOA, JSON.stringify({ filter: loc, src: tu, mode: xem, idx: so2 }));
    }, [loc, tu, xem, so2]);
    const T = thuoc(), het = import_app3.A.vocabList(), k = het.filter((v) => T[v.w]).length, pct = het.length ? Math.round(k / het.length * 100) : 0, q = tim.toLowerCase();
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
      import_app3.A.store.save();
      giu(nut, () => {
        if (xem === "cards" && K[w] && loc === "learning") setLat(false);
        ve();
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
      ].map(([m, t]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row v-tools", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "filters", role: "group", "aria-label": "Lọc", children: [
          ["all", "Tất cả", het.length],
          ["learning", "Đang học", het.length - k],
          ["known", "Đã thuộc", k]
        ].map(([f, t, n]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
    const P = import_app3.A.pager("vocab", L, { per: import_app3.A.pagerPer() * 2, key: khoa }), T = thuoc();
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "card v-list", "data-pgl": "vocab", children: P.rows.map((v) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "v-row" + (T[v.w] ? " known" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "v-say", "data-say": v.w, "aria-label": "Nghe " + v.w, onClick: () => import_app3.A.tts.play(v.w), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "ear", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "v-tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: v.w }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: v.m }),
          v.ex ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: v.ex }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "v-src", children: nguon(v) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "v-k", "data-known": v.w, "aria-pressed": !!T[v.w], onClick: (e) => danhDau(v.w, e.currentTarget), children: T[v.w] ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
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
  var demDung = (T, U) => {
    let n = 0;
    for (let i = 0; i < T.length && i < U.length; i++) if (U[i] === T[i]) n++;
    return n;
  };
  function DanhSach3({ cach }) {
    (0, import_man4.useDuLieu)();
    const [muc, setMuc] = (0, import_react3.useState)(() => sessionStorage.getItem(NHO_MUC) || "short"), giu = (0, import_man4.useGiuCho)(), id = maMod(cach), nghe = cach === "dict", bai = import_app4.A.copyTexts();
    const L = bai.filter((x) => x.lv === muc), khoa = L.filter((_, i) => import_app4.A.modLocked(id, i)), mo = L.filter((_, i) => !import_app4.A.modLocked(id, i));
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        import_chung4.DauTrang,
        {
          tren: "Module · " + (nghe ? "Nghe chép chính tả" : "Luyện gõ nhanh"),
          ten: nghe ? "Nghe và gõ lại thật chuẩn" : "Chép lại câu mẫu thật nhanh, thật chuẩn",
          phu: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            (nghe ? "Bấm loa, nghe rồi gõ lại. " : "") + "Chữ bạn gõ đúng có màu ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { style: { color: "var(--grnI)" }, children: "xanh" }),
            ", chữ sai có màu ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { className: "tx-amb", children: "vàng" }),
            ". Đồng hồ chạy khi bạn bắt đầu gõ."
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TongKet, { cach, bai }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "filters", children: MUC.map(([m, t]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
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
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid g-other", children: mo.map((x) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TheBai, { x, cach }, x.id)) }),
      khoa.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "card pad cp-lock", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: import_app4.A.uiTx("cpLocked", { n: khoa.length }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid g-other", children: khoa.slice(0, 30).map((x) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "card cp-item locked", "data-buymod": id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: x.title }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.NhanKhoa, {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "muted", children: x.sub }),
          nghe ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: x.text.slice(0, 60) + "…" })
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
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "cp-stats", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Tốc độ cao nhất", so: `${cao} từ/phút`, duoi: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Bài đã chép", so: L.length, duoi: `${luot} lượt` }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { ten: "Chính xác trung bình", so: `${Math.round(tong / Math.max(luot, 1))}%`, duoi: cach === "dict" ? "Nghe chép" : "Chép theo mẫu" })
    ] });
  }
  var DoanMau = (0, import_react3.memo)(function DoanMau2({ T, U, nghe, mo }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "cp-model", id: "cp-model", "aria-label": "Đoạn mẫu", children: T.split("").map((c, i) => {
      const ch = c === "\n" ? "↵\n" : c;
      if (i < U.length)
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: U[i] === c ? "c-ok" : "c-no", children: ch }, i);
      const an = nghe && i >= mo && /[A-Za-z0-9]/.test(c);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: (i === U.length ? "c-cur" : "") + (an ? " c-hid" : i < mo && nghe ? " c-hint" : ""), children: an ? "•" : ch }, i);
    }) });
  });
  function ChepBai({ x, cach }) {
    const nghe = cach === "dict", T = chuan(x.text), [go, setGo] = (0, import_react3.useState)(""), [giay, setGiay] = (0, import_react3.useState)(0), [mo, setMo] = (0, import_react3.useState)(0), [soGoiY, setSoGoiY] = (0, import_react3.useState)(0), [goiY, setGoiY] = (0, import_react3.useState)(null), [xong, setXong] = (0, import_react3.useState)(null), [chay, setChay] = (0, import_react3.useState)(false);
    const t0 = (0, import_react3.useRef)(0), dem = (0, import_react3.useRef)(0), o = (0, import_react3.useRef)(null), U = chuan(go), dung = demDung(T, U), n = Math.min(U.length, T.length);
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
      if (V.length < T.length) return;
      dungGio();
      const s = Math.max(1, Math.round((Date.now() - t0.current) / 1e3)), acc = Math.round(demDung(T, V) / T.length * 100), k = cach + ":" + x.id, B = tot(), cu = B[k], H = lichSu();
      import_app4.A.tieng(acc >= 80 ? "ok" : "some");
      if (!cu || acc > cu.acc || acc === cu.acc && s < cu.secs) B[k] = { acc, secs: s };
      H[k] = (H[k] || []).concat({ acc, secs: s, hints: soGoiY, at: Date.now() }).slice(-30);
      (0, import_man4.tinhNgayHoc)();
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
    const ve = () => {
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
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn btn-sm b-o", "data-backlist": "", onClick: ve, children: [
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
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "eyebrow", children: `${x.sub} · ${nghe ? "Nghe chép chính tả" : "Chép theo mẫu"}` }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { style: { fontSize: 20 }, children: x.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
          nghe ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                className: "btn b-o btn-sm",
                "data-listen": "",
                onClick: () => {
                  batGio();
                  import_app4.A.tts.play(T.replace(/\n+/g, " "), null);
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
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DoanMau, { T, U, nghe, mo }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { id: "cp-prog", style: { width: Math.round(n / T.length * 100) + "%" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { id: "cp-stat", className: "muted", children: `${n}/${T.length} ký tự` + (U || chay ? ` · ${n - dung} chỗ sai` : "") })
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
    const dinh = acc >= 95 && goiY === 0, kha = acc >= 80, loi = dinh ? giay < import_app4.A.words(x.text) * 2 ? "Vừa nhanh vừa chuẩn, quá đỉnh luôn!" : "Chép chuẩn từng chữ, giỏi lắm!" : acc >= 95 ? "Chuẩn rồi! Lần sau thử không dùng gợi ý nhé." : kha ? "Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn." : "Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!";
    const L = lichSu()[cach + ":" + x.id] || [], g = L.map((h) => h.secs), nhanh = Math.min(...g), cham = Math.max(...g);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "cp-res " + (dinh ? "ok" : kha ? "mid" : "no"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Be, { mood: dinh ? "win" : kha ? "ok" : "sad", s: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: loi }),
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
    const bai = import_app5.A.PIC_SETS[so2], [cau, setCau] = (0, import_react4.useState)(0), [go, setGo] = (0, import_react4.useState)(""), [mo, setMo] = (0, import_react4.useState)(0), [kq, setKq] = (0, import_react4.useState)([]), [ra, setRa] = (0, import_react4.useState)(null);
    const o = (0, import_react4.useRef)(null), tiep = (0, import_react4.useRef)(null), het = cau >= bai.words.length, dap = het ? "" : bai.words[cau][1];
    (0, import_man5.useChan)(!het && (cau > 0 || go) ? "Bạn đang làm dở bộ từ này. Nếu thoát ra, kết quả lượt này sẽ không được lưu." : null);
    (0, import_react4.useEffect)(() => {
      var _a;
      (_a = (ra ? tiep : o).current) == null ? void 0 : _a.focus();
    }, [cau, ra, mo]);
    (0, import_react4.useEffect)(() => () => import_app5.A.tts.stop(), []);
    const kiemTra = () => {
      const dung = chuan2(go) === dap;
      setKq((k) => [...k, dung && mo === 0]);
      setRa(dung ? "ok" : "no");
      import_app5.A.tieng(dung ? "ok" : "no");
      (0, import_man5.tinhNgayHoc)();
      import_app5.A.tts.play(dap, null);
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
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "pic-boxes", "aria-hidden": "true", children: dap.split("").map((c, i) => c === " " ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { className: "sp" }, i) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { children: i < mo || ra ? c : "" }, i)) }),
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
  var doc = (t, xong) => {
    const ok = import_app6.A.tts.play(t, xong);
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
      setTt((t) => t === "mau" ? "nghi" : t);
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
    const ghi = async () => {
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
        import_app6.A.toast("Chưa có quyền dùng micro. Bạn cho phép micro trong trình duyệt nhé.");
      } finally {
        dangXin.current = false;
      }
    };
    const nghe = () => {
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
    const ve = () => (0, import_man6.di)(GOC2);
    const baiSau = () => {
      if (import_app6.A.modLocked("shadow", so2 + 1)) import_app6.A.showModule("shadow");
      else (0, import_man6.di)(`${GOC2}/${import_app6.A.SHADOW[so2 + 1].id}`);
    };
    if (cau >= bai.s.length) {
      const n = cham.filter((r) => r === 2).length;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_chung6.CuoiBai, { dung: n, ten: `${n}/5 câu giống mẫu`, moc: n >= 4 ? ["win", "win"] : n >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: ve, children: "Danh sách bài" }),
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: ve, children: [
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "shd-step", "data-act": "listen", onClick: nghe, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: tt === "mau" ? "Đang phát…" : "Nghe mẫu" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: "Nghe kỹ nhịp và trọng âm" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "shd-step" + (tt === "ghi" ? " rec" : ""), "data-act": "rec", onClick: ghi, children: [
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
  var deMoi = (p) => xao(p).slice(0, SO_CAU).map(([mau, nghia]) => {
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
    const nhom = import_app7.A.PHRASES[so2], [de, setDe] = (0, import_react6.useState)(null), [luot, setLuot] = (0, import_react6.useState)(0);
    (0, import_react6.useEffect)(() => () => import_app7.A.tts.stop(), []);
    const lam = () => {
      setDe(deMoi(nhom.p));
      setLuot(luot + 1);
    };
    if (de)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(GhepCau, { de, so: so2, xem: () => setDe(null), lamLai: lam }, luot) });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => (0, import_man7.di)(GOC3), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", children: `Nhóm ${so2 + 1} · ${nhom.name} · ${nhom.use}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "ph-list", children: nhom.p.map(([mau, nghia, dung]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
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
    const [i, setI] = (0, import_react6.useState)(0), [dung, setDung] = (0, import_react6.useState)(0), [ghep, setGhep] = (0, import_react6.useState)([]), [ra, setRa] = (0, import_react6.useState)(null), hen = (0, import_react6.useRef)(0);
    (0, import_man7.useChan)(i < de.length && (i > 0 || ghep.length) ? "Bạn đang làm dở bài ghép câu. Nếu thoát ra, lượt này sẽ không được tính." : null);
    (0, import_react6.useEffect)(() => () => clearTimeout(hen.current), []);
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
      if (import_app7.A.tieng(ok ? "ok" : "no")) hen.current = window.setTimeout(() => import_app7.A.tts.play(c.mau), 500);
      else import_app7.A.tts.play(c.mau);
    };
    const sangCau = () => {
      clearTimeout(hen.current);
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
    const M = import_app8.A.mistakes, giu = (0, import_man8.useGiuCho)(), [luu, datLuu] = (0, import_react7.useState)(doc2), SS = import_app8.A.sessionsOf(cid).filter((S) => M.items(S).length), f = luu.ses !== "all" && !SS.some((S) => S.id === luu.ses) ? { ...luu, ses: "all" } : luu, list = (f.ses === "all" ? SS : SS.filter((S) => S.id === f.ses)).flatMap((S) => M.items(S)), open = M.sum(list.filter((x) => x.st === "open")), mot = f.ses !== "all" ? import_app8.A.findSession(f.ses) : void 0, dau = SS.find((S) => M.count(S)), h = M.listHTML(list, f, "all");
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
    ] }) : dau ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-r", "data-mk": `all:${dau.id}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "redo", s: 16 }),
      " " + import_app8.A.uiTx("wsRedo", { n: M.count(dau), b: dau.no })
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
      SS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "ws-f", children: [["all", "Mọi bài học"], ...SS.map((S) => [S.id, "Bài " + S.no])].map(([k, t]) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "ws-chip", "data-mkf": `ses:${k}`, "aria-pressed": f.ses === k, children: t }, k)) }) : null,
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
      const C = L.filter((c) => c.exam === e);
      cid = (C.find((c) => c.id === import_app9.A.myCourse()) || C.find((c) => import_app9.A.courseAccess(c.id) === "on") || C[0] || { id: cid }).id;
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
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "hz-next hz-sk", children: L.map(({ k, m, T }) => {
        const ruot = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: m.icon, s: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: m.name }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { className: "bar" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: import_app9.A.uiTx("hzNoScore") }),
          T ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
            import_app9.A.uiTx("hzTry1") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 14 })
          ] }) : null
        ] });
        return T ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: import_app9.A.url.exam(T.id), className: "card hz-n", children: ruot }, k) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "card hz-n", children: ruot }, k);
      }) })
    ] });
  }
  var coKyNang = (ky) => new Set(import_app9.A.PRACTICE.filter((x) => import_app9.A.examOf(x) === ky && /^(core|listening|reading|writing|speaking)$/.test(x.skill)).map((x) => x.skill)).size > 1;
  function diem4(t) {
    if (t.score10 == null) return t.trang ? import_app9.A.uiTx("histTrang") : t.skill === "speaking" ? "Đã nói" : t.words + " từ";
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      t.n ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "muted", children: import_app9.A.uiTx("histRaw", { dung: import_app9.A.num1(t.r), tong: t.n }) }),
        " "
      ] }) : null,
      import_app9.A.num1(t.score10) + "/10",
      t.phan ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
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
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "hist", "data-pgl": "tests", children: PT.rows.map((t) => {
          const u = import_app9.A.tienDo.link(t), canThiep = !!t.flags && import_app9.A.clk.cheated(t.flags);
          const ruot = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
              t.title,
              t.flags ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { className: `tag ${canThiep ? "t-red" : "t-gray"} clk-tag`, title: import_app9.A.clk.text(t.flags), children: canThiep ? "Có can thiệp" : "Rời trang" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: new Date(t.date).toLocaleDateString("vi-VN") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("b", { children: [
              diem4(t),
              u ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 14 }) : null
            ] })
          ] });
          const k = ds.indexOf(t);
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
    const ky = c ? c.exam : import_app9.A.startExam(), kyCua = (t) => {
      const T = import_app9.A.PRACTICE.find((x) => x.id === t.id);
      return T ? import_app9.A.examOf(T) : "VSTEP";
    }, coDe = import_app9.A.PRACTICE.some((x) => import_app9.A.examOf(x) === ky), coThi = import_app9.A.MOCKS.some((x) => import_app9.A.examOf(x) === ky), de = tests.filter((t) => t.skill !== "mock" && !t.phan && kyCua(t) === ky), coDiem = de.filter((t) => t.score10 != null), tb = coDiem.length ? coDiem.reduce((a, t) => a + t.score10, 0) / coDiem.length : null, moi = !tests.length && !Object.keys(st.lessons || {}).length;
    if (!c && moi) {
      const H = import_app9.A.heroCta();
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          import_chung9.MoDau,
          {
            mood: "hi",
            ten: import_app9.A.uiTx("hzFirst"),
            phu: import_app9.A.uiTx(coDe ? "progFresh" : "progFreshLes"),
            nut: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-r", href: H.href, children: H.btn }),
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
      if (!tests.some((t) => t.score10 != null) && !cs.some((x) => import_app9.A.sessionStats(x).started))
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
      const thi = tests.filter((t) => {
        if (t.skill !== "mock" || t.score10 == null || t.phan) return false;
        const M = import_app9.A.MOCKS.find((x) => x.id === t.id);
        return M ? import_app9.A.examOf(M) === c.exam : c.exam === "VSTEP";
      });
      const rutGon = tests.some((t) => {
        const M = t.skill === "mock" && t.phan ? import_app9.A.MOCKS.find((x) => x.id === t.id) : void 0;
        return !!M && import_app9.A.examOf(M) === c.exam;
      });
      if (coThi && tests.some((t) => t.skill === "mock" && (t.score10 != null || t.phan)))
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
    const dau = ky === "VSTEP" && !!import_app9.A.loTrinh.tienTri(), s1 = import_app9.A.sessionsOf(cid || import_app9.A.myCourse() || import_app9.A.MAIN_COURSE)[0];
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      hero,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "stack pg-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Tổng quan" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pg-top" + (dau ? "" : " no-odds"), children: [
          dau ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "card pad pg-odds", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_manh.NhaTienTri, {}) }) : null,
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
  function Muc({ id, ve, ten, mo, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { className: "pf-sec", id, open: mo, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("summary", { className: "hb-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: import_app10.A.icon[ve] ? ve : "gear", s: 18 }) }),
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
      const t = setTimeout(() => datCho(false), 6e3);
      return () => clearTimeout(t);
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
          const p = lam();
          if (p) datBan(true);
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
    const p = import_app10.A.store.get().profile, u = import_app10.A.auth ? import_app10.A.auth.user() : null, t = import_app10.A.targetField();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad pf-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "avatar", children: (p.name || "B").trim().charAt(0).toUpperCase() }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: { fontSize: 22 }, children: p.name || "Học viên The Tutors" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted pf-goal", children: t.set ? `Mục tiêu ${t.exam} ${t.val}` : import_app10.A.uiTx("noGoal") }),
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
    const O3 = import_app10.A.demoOwn(), D = import_app10.A.demoAdd(), n = D.mods.filter((x) => x in import_app10.A.MODULES).length;
    const dang = [O3.length ? O3.join(", ") : import_app10.A.uiTx("demoOwnNone", {})].concat(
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
    const p = import_app10.A.store.get().profile;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack", id: "pf-info", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: tieuDe, children: "Thông tin học tập" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: import_app10.A.uiTx("profEditNote", {}) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "form", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O2, { id: "f-name", f: "name", nhan: "Tên hiển thị", gt: p.name, placeholder: "Ví dụ: Lan", autoComplete: "nickname" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O2, { id: "f-full", f: "fullName", nhan: "Họ và tên đầy đủ", gt: p.fullName, placeholder: "Ví dụ: Nguyễn Thị Lan", autoComplete: "name", maxLength: 60 }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O2, { id: "f-phone", f: "phone", nhan: "Số điện thoại", gt: p.phone, type: "tel", inputMode: "tel", maxLength: 11, autoComplete: "tel" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          O2,
          {
            id: "f-email",
            f: "email",
            nhan: "Email",
            gt: p.email,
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
            gt: p.examDate,
            type: "date",
            phu: import_app10.A.hien("lotrinh") ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "pf-plan", href: "#/lo-trinh", children: "Xem lộ trình đến ngày thi ›" }) : null
          }
        )
      ] })
    ] });
  }
  function MauNhan() {
    const p = import_app10.A.store.get().profile;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "stack", style: { gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { style: nho2, children: "Màu nhấn" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "seg", role: "group", "aria-label": "Màu nhấn", children: [
        ["buddy", "Theo bé đồng hành"],
        ["brand", "Đỏ The Tutors"]
      ].map(([k, t]) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          "data-bdtheme": k,
          "aria-pressed": (p.bdTheme || "buddy") === k,
          onClick: () => {
            p.bdTheme = k;
            import_app10.A.store.save();
            import_app10.A.applyBuddyTheme();
            import_app10.A.rerenderView();
          },
          children: t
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
    const C = import_app10.A.contact(), tel = String(C.hotline || "").replace(/[^\d+]/g, ""), web = (u) => /^https?:\/\//.test(u || "");
    if (!(C.hotline || C.zalo || C.email || (C.branches || []).length)) return null;
    const ngoai = (href, t) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href, target: "_blank", rel: "noopener", children: t });
    const fb = [C.facebook, C.facebook2].filter(web);
    const dong = [
      ["Hotline", tel ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: "tel:" + tel, children: C.hotline }) : null],
      ["Zalo", C.zalo ? ngoai("https://zalo.me/" + String(C.zalo).replace(/[^\d]/g, ""), C.zalo) : null],
      ["Email", C.email ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: "mailto:" + C.email, children: C.email }) : null],
      ["Website", web(C.website) ? ngoai(C.website, C.website.replace(/^https?:\/\//, "")) : null],
      ...fb.map((u, i) => [fb.length > 1 ? "Fanpage " + (i + 1) : "Fanpage", ngoai(u, u.replace(/^https?:\/\/(www\.)?/, ""))]),
      ...(C.branches || []).filter(Boolean).map((b, i) => ["Cơ sở " + (i + 1), b])
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Muc, { id: "lien-he", ve: "phone", ten: "pfContact", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", style: nho2, children: `Cần hỗ trợ về khóa học, thanh toán hay đăng ký thi, bạn gọi hoặc nhắn cho ${C.brand || "trung tâm"}.` }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "co-kv", children: dong.map(
        ([k, v]) => v ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "co-kv-r", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: k }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: v })
        ] }, k) : null
      ) }),
      C.company ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "muted", children: C.company }) : null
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
      const t = e.target, f = t.dataset.f;
      if (!f) return;
      import_app10.A.setProfile(f, t.value);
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

  // man/thi/DangKyThi.tsx
  var import_react10 = __toESM(require_react());
  var import_app12 = __toESM(require_app());
  var import_chung12 = __toESM(require_chung());
  var import_html7 = __toESM(require_html());
  var import_man11 = __toESM(require_man());

  // man/thi/chung.tsx
  var import_app11 = __toESM(require_app());
  var import_chung11 = __toESM(require_chung());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var X = (k, v) => import_app11.A.uiTx(k, v);
  var NhanTT = ({ r }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag er-t-" + import_app11.A.thi.ST[r.status].tone, children: import_app11.A.thi.ST[r.status].name });
  function DayBuoc({ cls, L, cur, ...o }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ol", { className: cls, ...o, children: L.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("li", { className: i < cur ? "done" : i === cur ? "cur" : "", "aria-current": i === cur ? "step" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { children: i < cur ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_chung11.Icon, { ve: "check", s: 12 }) : i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t })
    ] }, t)) });
  }
  function TienTrinh({ r }) {
    const { ST, MAIN } = import_app11.A.thi;
    if (r.status === "cancelled") return null;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
    const { dmy, want, testOf } = import_app11.A.thi, co = r.date && ["registered", "scored", "agree"].includes(r.status), noi = (L) => L.filter(Boolean).join(" · ");
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "eyebrow", children: noi([r.exam, testOf(r)]) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { children: co ? noi([dmy(r.date), r.place]) : want(r, true) || r.place || "" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "muted", children: noi([co ? r.time : r.city, (r.info || {}).fullName]) })
    ] });
  }
  var LoiNhan = ({ r }) => r.msg ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "er-msg", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: "Trung tâm nhắn:" }),
    " " + r.msg
  ] }) : null;
  var Dong = ({ k, v }) => v ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: k }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: v })
  ] }) : null;

  // man/thi/DangKyThi.tsx
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var The2 = ({ r }) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "card pad er-card", href: import_app12.A.url.examReg(r.id), children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TenDangKy, { r }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(NhanTT, { r })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TienTrinh, { r }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LoiNhan, { r })
  ] });
  var Nhom = ({ ten, L }) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: ten }) }),
    L.map((r) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(The2, { r }, r.id))
  ] }) : null;
  function DangKyThi() {
    (0, import_man11.useDuLieu)();
    (0, import_react10.useEffect)(() => import_app12.A.thi.pull(15e3), []);
    const T = import_app12.A.thi, L = import_app12.A.examRegs.all().slice().reverse(), xong = L.filter((r) => ["scored", "cancelled"].includes(r.status)), dang = L.filter((r) => !xong.includes(r)), nhap = T.draftOf(T.DK0), ten = "Đăng ký thi " + T.exams().map((x) => x.exam).join(", "), nut = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: import_app12.A.url.examRegNew(), children: nhap && nhap.F.exam ? X("erGoOn", { ky: nhap.F.exam }) : X("erNew") });
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.DauTrang, { cls: "er-hero", ten, phu: X("erSub"), ben: nut }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.MoDau, { mood: "hi", ten, phu: X("erSub"), nut }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html7.Html, { h: import_app12.A.examRegReminder() }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Nhom, { ten: "Đăng ký của bạn", L: dang }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Nhom, { ten: "Đã xong hoặc đã hủy", L: xong }),
      L.length ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ol", { className: "hz-next er-3", children: ["erS1", "erS2", "erS3"].map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: "card hz-n", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "er-no", children: i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: X(k) })
      ] }, k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "er-priv", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: "lock", s: 13 }),
        " " + X(T.thu() ? "erPrivTry" : T.mau() ? "erPrivDemo" : "erPriv")
      ] })
    ] });
  }
  var KhongNhan = () => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card empty les-lock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Be, { mood: "think", s: 88 }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: X("erNoT") }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted", children: X("erNoS") }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: "#/", children: X("nfUp", { trang: "Trang chủ" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-o", href: import_app12.A.url.examRegNew(), children: X("erNoGo") })
    ] })
  ] });
  (0, import_man11.dangKy)(
    "examReg",
    () => import_app12.A.examRegFor() ? { title: "Đăng ký thi", edit: () => "#/don-dang-ky-thi", than: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(DangKyThi, {}) } : { title: "Đăng ký thi", edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(KhongNhan, {}) }
  );

  // man/thi/MotDangKy.tsx
  var import_react11 = __toESM(require_react());
  var import_app13 = __toESM(require_app());
  var import_chung14 = __toESM(require_chung());
  var import_html8 = __toESM(require_html());
  var import_man12 = __toESM(require_man());
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var hoi = (title, tx, ok) => import_app13.A.dialog({ title, html: `<p class="muted">${tx}</p>`, ok, cancel: "Giữ lại", cls: "dlg-sm" });
  function MotDangKy({ id }) {
    (0, import_man12.useDuLieu)();
    const ve = () => import_app13.A.rerenderView(), T = import_app13.A.thi, r = import_app13.A.examRegs.find(id);
    (0, import_react11.useEffect)(() => T.pull(15e3), [T]);
    if (!r)
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung14.Be, { mood: "sad", s: 80 }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Không tìm thấy đăng ký này" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "btn b-r", href: "#/dang-ky-thi", children: "Về danh sách" })
      ] });
    const n = r.date ? T.days(r.date) : null, mo = T.OPEN.includes(r.status), choChot = r.status === "agree" && !r.ok, dong = ["cancelled", "scored"].includes(r.status), ho = import_app13.A.store.get().profile;
    const nay = !r.srv && !T.thu() && mo ? X("erDLocal") : r.status === "registered" && n != null && n < 0 ? X("erDPast") : T.qua(r) ? X("erDLate") : r.status === "agree" && r.ok ? X("erDOk") : X(T.ST[r.status].desc, { sdt: (r.info || {}).phone || "" });
    const loi = (z) => {
      if (z.o) T.keep(z.o);
      import_app13.A.toast(X(z.error === "st" ? "erLateEdit" : z.error === "new" ? "erOkNew" : "erNet"), { type: "warn" });
      ve();
    };
    const gui = (act, p, nut) => import_app13.A.busyBtn(
      T.send(act, { id, ...p }).then((z) => {
        if (!z.ok || !z.o) return loi(z);
        T.keep(z.o);
        ve();
      }),
      nut
    );
    const tren = (doi, s, at, note) => {
      import_app13.A.examRegs.put({ ...r, ...doi, hist: (r.hist || []).concat({ s, at, note }) });
      ve();
    };
    const chot = (nut) => {
      const at = Date.now();
      if (r.srv) gui("ok", { upd: r.upd }, nut);
      else tren({ ok: at, upd: at }, "agree", at, "Học viên đồng ý lịch thi");
    };
    const huy = async (nut) => {
      if (!await hoi("Hủy đăng ký thi này?", "Trung tâm sẽ ngừng tìm lịch cho bạn.", "Hủy đăng ký")) return;
      if (r.srv) gui("cancel", {}, nut);
      else tren({ status: "cancelled" }, "cancelled", Date.now(), "Học viên hủy");
    };
    const xoa = async (nut) => {
      if (!await hoi("Xóa hẳn đăng ký này?", "Mọi thông tin bạn đã gửi trong đăng ký này sẽ bị xóa ở trung tâm và không lấy lại được.", "Xóa hẳn"))
        return;
      const ve0 = () => {
        import_app13.A.examRegs.saveAll(import_app13.A.examRegs.all().filter((x) => x.id !== id));
        if (import_app13.A.loc.hash === import_app13.A.url.examReg(id)) (0, import_man12.di)("#/dang-ky-thi");
        else ve();
      };
      if (!r.srv) return ve0();
      import_app13.A.busyBtn(
        T.send("del", { id }).then((z) => z.ok || z.error === "id" ? ve0() : loi(z)),
        nut
      );
    };
    const theoNgay = () => {
      ho.examDate = r.date;
      import_app13.A.store.save();
      import_app13.A.toast("Lộ trình đã được tính theo ngày thi này");
      ve();
    };
    const hist = (r.hist || []).slice().reverse();
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(TenDangKy, { r }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(NhanTT, { r })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(TienTrinh, { r }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "er-now", children: nay }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LoiNhan, { r }),
        ["agree", "registered", "scored"].includes(r.status) && (r.date || r.place) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "er-kv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Dong, { k: "Ngày thi", v: r.date ? T.dmy(r.date) + (n >= 0 ? ` · còn ${n} ngày` : "") : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Dong, { k: "Giờ, phòng thi", v: r.time }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Dong, { k: "Nơi thi", v: r.place }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Dong, { k: "Lệ phí thi", v: r.fee }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Dong, { k: "Số báo danh", v: r.sbd }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Dong, { k: "Điểm thi", v: r.score })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          choChot ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "btn b-r", "data-er": "ok", onClick: (e) => chot(e.currentTarget), children: X("erOkBtn") }) : null,
          mo ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "btn " + (r.status === "fix" ? "b-r" : "b-o"), href: import_app13.A.url.examRegEdit(r.id), children: choChot ? X("erOkNo") : "Sửa thông tin" }) : null,
          import_app13.A.zaloNum() && !dong ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { className: "btn b-o", "data-er": "zalo", onClick: () => T.zalo(r), children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung14.Icon, { ve: "zalo", s: 18 }),
            " " + X("erZalo")
          ] }) : null,
          r.status === "registered" && r.date && n >= 0 && ho.examDate !== r.date ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "btn b-o", "data-er": "setdate", onClick: theoNgay, children: "Dùng ngày này cho lộ trình" }) : null,
          mo ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "btn b-link", "data-er": "cancel", onClick: (e) => huy(e.currentTarget), children: "Hủy đăng ký" }) : null,
          dong ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "btn b-o", "data-er": "del", onClick: (e) => xoa(e.currentTarget), children: "Xóa hẳn" }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { style: { fontSize: 18 }, children: "Thông tin bạn đã gửi" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html8.Html, { h: import_app13.A.regWantRows(r) + import_app13.A.regInfoRows(r.info || {}, r.exam) }) })
      ] }),
      hist.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { style: { fontSize: 18 }, children: "Lịch sử cập nhật" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "hist", children: hist.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
            T.ST[h.s] ? T.ST[h.s].name : h.s,
            h.note ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "muted", children: h.note })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "muted", children: new Date(h.at).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }) })
        ] }, hist.length - i)) })
      ] }) : null
    ] });
  }
  (0, import_man12.dangKy)("examRegDetail", (id = "") => ({
    title: "Đăng ký thi",
    edit: () => "#/ho-so-thi/" + encodeURIComponent(id),
    crumb: ["#/dang-ky-thi", "Đăng ký thi"],
    than: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(MotDangKy, { id })
  }));

  // man/thi/FormThi.tsx
  var import_react12 = __toESM(require_react());
  var import_app14 = __toESM(require_app());
  var import_chung16 = __toESM(require_chung());
  var import_html9 = __toESM(require_html());
  var import_man13 = __toESM(require_man());
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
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
    purpose: import_app14.A.REG_PURPOSES[0]
  });
  var khoaNhap = (cu) => import_app14.A.thi.DK0 + (cu ? "-" + cu.id : "");
  var tuoi = (dob) => (new Date(import_app14.A.thi.today()).getTime() - new Date(dob).getTime()) / NAM;
  var dangGui = () => /^#\/dang-ky-thi\/.*(moi|sua)$/.test(import_app14.A.loc.hash);
  var daCo = (ky, cu) => cu ? void 0 : import_app14.A.examRegs.all().find((r) => r.exam === ky && (import_app14.A.thi.OPEN.includes(r.status) || r.status === "registered" && (!r.date || import_app14.A.thi.days(r.date) >= 0)));
  function hopKyThi(F) {
    const c = import_app14.A.thi.exCfg(F.exam), L = c.levels || [], T = c.tests || [], p = import_app14.A.store.get().profile, muc = (p.goals || {})[F.exam] || p.target;
    if (!L.includes(F.level)) F.level = L.includes(muc) ? muc : "";
    if (!T.includes(F.test)) F.test = T[0] || "";
  }
  function formMoi(cu) {
    let F;
    if (cu) {
      const g = JSON.parse(JSON.stringify(cu));
      F = { ...g, any: !!cu.month && !(cu.weeks || []).length, month: cu.month || "none", info: { ...g.info, idNo: "" } };
    } else {
      const p = import_app14.A.store.get().profile, L = import_app14.A.thi.exams().map((x) => x.exam), own = [...new Set(import_app14.A.COURSES.filter((c) => c.owned).map((c) => c.exam))].filter((x) => L.includes(x)), mot = L.length === 1 ? L[0] : own.length === 1 ? own[0] : "";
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
        info: { fullName: p.fullName || p.name || "", phone: p.phone || "", email: p.email || "", nationality: "Việt Nam", idType: "CCCD" },
        status: ""
      };
    }
    if (F.exam) hopKyThi(F);
    return F;
  }
  function moForm(cu) {
    const T = import_app14.A.thi, sv = T.draftOf(khoaNhap(cu)), F = sv ? sv.F : formMoi(cu);
    F.agree = false;
    const cho = sv ? F.month + (F.weeks || []).join() : "";
    if (F.month && F.month !== "none") {
      if (!T.months().includes(F.month)) {
        F.month = "";
        F.weeks = [];
      } else F.weeks = (F.weeks || []).filter((w) => T.wOpen(F.month).includes(w));
    }
    if (F.exam) hopKyThi(F);
    const qua = !!sv && cho !== F.month + (F.weeks || []).join();
    return { F, step: sv && !qua ? Math.min(2, sv.step || 0) : 0, loi: {}, khoiPhuc: !!sv, dung: false, xong: false, ban: false, hong: "" };
  }
  function Nhom2({ ten, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "er-q", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "form", children })
    ] });
  }
  function Hoi({ ten, loi, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "er-q" + (loi ? " er-bad" : ""), role: "group", "aria-label": ten, children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { children: ten }),
      children,
      loi ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "er-err", children: loi }) : null
    ] });
  }
  var Chon = ({ on, t, s, ...o }) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", className: "er-s", "aria-pressed": on, ...o, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: t }),
    s ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { children: s }) : null
  ] });
  var TuyY = () => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { className: "muted", children: "(không bắt buộc)" })
  ] });
  function FormThi({ cu }) {
    var _a;
    const ve = (0, import_man13.useDuLieu)(), T = import_app14.A.thi, ref = (0, import_react12.useRef)(null), M = (_a = ref.current) != null ? _a : ref.current = moForm(cu), hen = (0, import_react12.useRef)(0);
    const { F, step, loi } = M, I = F.info, KHOA3 = khoaNhap(cu), hoChieu = I.idType === "Hộ chiếu", coSo = !!cu && !!cu.info.idNo && I.idType === cu.info.idType, thang = F.month && F.month !== "none" ? F.month : "";
    const ghi = () => {
      try {
        localStorage.setItem(KHOA3, JSON.stringify({ v: 2, F: M.F, step: M.step, at: Date.now() }));
      } catch {
      }
    };
    const luuNhap = () => {
      clearTimeout(hen.current);
      if (M.F.exam && !M.xong) hen.current = window.setTimeout(ghi, 300);
    };
    const boNhap = () => {
      clearTimeout(hen.current);
      localStorage.removeItem(KHOA3);
    };
    (0, import_react12.useEffect)(
      () => () => {
        clearTimeout(hen.current);
        if (M.F.exam && M.dung && !M.xong) ghi();
      },
      []
    );
    const doi = (lam) => {
      M.dung = true;
      lam();
      luuNhap();
      ve();
    };
    const go = (o, k, v) => doi(() => {
      o[k] = v;
      delete M.loi[k];
      if (k === "idType") M.loi = {};
    });
    const oNhap = (k, ruot, phu, tuyY) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "field" + (loi[k] ? " er-bad" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { htmlFor: "er-" + k, children: [
        T.nhan(k),
        tuyY ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TuyY, {}) : null
      ] }),
      ruot("er-" + k, loi[k] ? { "aria-invalid": true, "aria-describedby": "er-e-" + k } : {}),
      loi[k] ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { className: "er-err", id: "er-e-" + k, children: loi[k] }) : phu ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { className: "muted", "data-hint": k, children: phu }) : null
    ] }, k);
    const danhDau = (o, k) => o === F ? { "data-f": k } : { "data-i": k };
    const gt = (o, k) => String(o[k] || "");
    const chu4 = (o, k, thuoc2, phu, tuyY) => oNhap(
      k,
      (id, mo) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("input", { id, ...danhDau(o, k), value: gt(o, k), onChange: (e) => go(o, k, e.target.value), ...thuoc2, ...mo }),
      phu,
      tuyY
    );
    const chonMot = (o, k, L) => oNhap(k, (id, mo) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("select", { id, ...danhDau(o, k), value: gt(o, k), onChange: (e) => go(o, k, e.target.value), ...mo, children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { value: "", children: "Chọn…" }),
      L.map((x) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { children: x }, x))
    ] }));
    const goiY = (id, L) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("datalist", { id, children: (L || []).map((x) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { value: x }, x)) });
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
      delete loi.month;
      delete loi.weeks;
    });
    const doiTuan = (w) => doi(() => {
      if (w === "any") {
        F.any = !F.any;
        F.weeks = [];
      } else {
        F.any = false;
        F.weeks = F.weeks.includes(w) ? F.weeks.filter((x) => x !== w) : F.weeks.concat(w).sort();
      }
      delete loi.weeks;
    });
    const buocThoiGian = () => {
      const c = T.exCfg(F.exam);
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Hoi, { ten: X("erQExam"), loi: loi.exam, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "er-pick2", children: T.exams().map((e) => {
          const t = daCo(e.exam, cu);
          return t ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", { className: "card pad er-opt", href: import_app14.A.url.examReg(t.id), children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: e.exam }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "muted", children: X("erTaken") })
          ] }, e.exam) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
            "button",
            {
              type: "button",
              className: "card pad er-opt",
              "data-ex": e.exam,
              "aria-pressed": F.exam === e.exam,
              hidden: !!cu && cu.exam !== e.exam,
              onClick: () => doiKy(e.exam),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: e.exam }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "muted", children: e.desc || "" })
              ]
            },
            e.exam
          );
        }) }) }),
        F.exam ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Hoi, { ten: X("erQMonth"), loi: loi.month, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "er-sess", children: [
            T.months().map((x) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Chon, { "data-mo": x, on: F.month === x, t: T.mText(x), onClick: () => doiThang(x) }, x)),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Chon, { "data-mo": "none", on: F.month === "none", t: X("erMonthNo"), onClick: () => doiThang("none") })
          ] }) }),
          thang ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Hoi, { ten: X("erQWeek", { thang: import_app14.A.lowF(T.mText(thang)) }), loi: loi.weeks, children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "er-sess", children: [
              T.wOpen(thang).map((w) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Chon, { "data-we": w, on: !F.any && F.weeks.includes(w), t: "Tuần " + w, s: T.wText(thang, w), onClick: () => doiTuan(w) }, w)),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Chon, { "data-we": "any", on: F.any, t: X("erWeekAny"), onClick: () => doiTuan("any") })
            ] }),
            (F.any || F.weeks.length) && T.soon({ exam: F.exam, month: thang, weeks: F.any ? [] : F.weeks }) ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "er-soon", children: X("erSoon", { ky: F.exam }) }) : null
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "form", children: [
            chonMot(F, "level", c.levels || []),
            (c.tests || []).length ? chonMot(F, "test", c.tests) : null,
            chu4(F, "city", { list: "er-cities", maxLength: 80, autoComplete: "off", placeholder: "Ví dụ: TP.HCM" }),
            chu4(F, "need", { type: "date", min: T.today() }, X("erNeedS"), true)
          ] }),
          goiY("er-cities", T.cfg().cities),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { htmlFor: "er-note", children: [
              T.nhan("note"),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TuyY, {})
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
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
    const buocCaNhan = () => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      T.mau() ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "button",
        {
          type: "button",
          className: "btn btn-sm b-o er-mau",
          "data-er-mau": "",
          onClick: () => doi(() => {
            for (const [k, v] of Object.entries(MAU())) if (!String(I[k] || "").trim() && !(k === "idNo" && coSo)) I[k] = v;
            M.loi = {};
          }),
          children: X("erMau")
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Nhom2, { ten: X("erG1"), children: [
        chu4(
          I,
          "fullName",
          { autoComplete: "name", maxLength: 60 },
          F.exam === "APTIS" ? X("erLatin", { ten: T.latin(I.fullName) || "NGUYEN VAN A" }) : ""
        ),
        chu4(I, "dob", { type: "date", autoComplete: "bday", max: T.today() }),
        chonMot(I, "gender", ["Nam", "Nữ"]),
        vstep ? chu4(I, "birthPlace", { maxLength: 60, placeholder: "Ví dụ: Đồng Nai" }) : null,
        vstep ? chu4(I, "ethnic", { maxLength: 30, placeholder: "Ví dụ: Kinh" }) : null,
        chu4(I, "nationality", { maxLength: 40 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Nhom2, { ten: X("erG2"), children: [
        chonMot(I, "idType", ["CCCD", "Hộ chiếu"]),
        chu4(
          I,
          "idNo",
          { inputMode: hoChieu ? "text" : "numeric", maxLength: 14, autoComplete: "off", placeholder: coSo ? T.mask(cu.info.idNo) : void 0 },
          coSo ? X("erIdKeep") : hoChieu ? "" : X("erId12")
        ),
        chu4(I, "idIssue", { type: "date", max: T.today() }),
        chu4(I, "idPlace", { list: "er-places", maxLength: 80, autoComplete: "off", placeholder: "Ví dụ: Bộ Công an" }),
        chu4(I, "idExpiry", { type: "date" }, hoChieu ? "" : X("erExpS"), !hoChieu),
        goiY("er-places", T.cfg().idPlaces)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Nhom2, { ten: X("erG3"), children: [
        chu4(I, "phone", { type: "tel", inputMode: "tel", maxLength: 14, autoComplete: "tel" }, X("erPhoneS")),
        chu4(I, "email", { type: "email", autoComplete: "email", maxLength: 80 }),
        chu4(I, "address", { maxLength: 160, autoComplete: "street-address" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Nhom2, { ten: X("erG4"), children: [
        chu4(I, "org", { maxLength: 100 }),
        chu4(I, "studentId", { maxLength: 30, autoComplete: "off" }, "", true),
        chonMot(I, "purpose", import_app14.A.REG_PURPOSES),
        chu4(I, "specialNote", { maxLength: 200, placeholder: X("erSpecPh") }, "", true)
      ] })
    ] });
    const nay = () => {
      const { any, agree, ...r } = F;
      return { ...r, month: thang, weeks: any ? [] : F.weeks, info: { ...I, ...coSo && !I.idNo ? { idNo: cu.info.idNo } : {} } };
    };
    const buocXem = () => {
      var _a2;
      const r = nay(), tx = import_app14.A.MENTOR_ROOM ? (_a2 = import_app14.A.mq) == null ? void 0 : _a2.tx : void 0, link = tx ? { u: tx("cPolicyUrl"), t: tx("cPolicy") } : { u: "https://thetutors.edu.vn/chinh-sach-bao-mat/", t: "Xem chính sách" };
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_html9.Html, { h: import_app14.A.regWantRows(r) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_html9.Html, { h: import_app14.A.regInfoRows(r.info, r.exam) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "er-chk" + (loi.agree ? " er-bad" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("input", { type: "checkbox", "data-f": "agree", checked: !!F.agree, onChange: (e) => go(F, "agree", e.target.checked) }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { children: [
            X("erAgree") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { href: link.u, target: "_blank", rel: "noopener", children: link.t })
          ] })
        ] }),
        loi.agree ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "er-err", children: loi.agree }) : null,
        I.dob && tuoi(I.dob) < 16 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "er-soon", children: X("erTeen") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "er-priv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung16.Icon, { ve: "info", s: 14 }),
          " " + X(T.thu() ? "erPrivTry" : T.mau() ? "erPrivDemo" : "erFree")
        ] }),
        M.hong ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "exp-note warn", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung16.Icon, { ve: "info", s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: X(M.hong) }),
          import_app14.A.zaloNum() && M.hong !== "erLateEdit" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-er": "zalo", onClick: () => T.zalo(nay()), children: X("erZalo") }) : null
        ] }) : null
      ] });
    };
    const kiem = () => {
      const E = {}, can = (o, L) => L.forEach((k) => !gt(o, k).trim() && (E[k] = X("erNeedF"))), homNay = T.today();
      if (step === 0) {
        if (!F.exam) return { exam: X("erNeedExam") };
        if (!F.month) E.month = X("erNeedMonth");
        else if (thang && !F.any && !F.weeks.length) E.weeks = X("erNeedWeek");
        can(F, ["level", "city", ...(T.exCfg(F.exam).tests || []).length ? ["test"] : []]);
        if (F.need && F.need < homNay) E.need = X("erBadDate");
      }
      if (step === 1) {
        can(I, ["fullName", "dob", "gender", "nationality", "idType", "idIssue", "idPlace", "phone", "email", "address", "org", "purpose"]);
        can(I, [...coSo ? [] : ["idNo"], ...vstep ? ["birthPlace", "ethnic"] : [], ...hoChieu ? ["idExpiry"] : []]);
        const so2 = String(I.idNo || "").replace(/[\s.-]/g, "");
        if (I.fullName && I.fullName.trim().split(/\s+/).length < 2) E.fullName = "Bạn ghi đủ họ và tên nhé";
        if (so2 && !(hoChieu ? /^[A-Z0-9]{6,12}$/i : /^\d{12}$/).test(so2)) E.idNo = hoChieu ? "Số hộ chiếu chưa đúng" : "Số CCCD gồm 12 chữ số";
        if (I.phone && !/^0\d{9}$/.test(I.phone.replace(/[\s.-]/g, ""))) E.phone = "Số điện thoại cần đủ 10 số và bắt đầu bằng 0";
        if (I.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I.email.trim())) E.email = "Email chưa đúng";
        if (I.dob && !(tuoi(I.dob) >= 13 && tuoi(I.dob) <= 90)) E.dob = "Ngày sinh chưa đúng";
        if (I.idIssue && (I.idIssue > homNay || I.dob && I.idIssue < I.dob)) E.idIssue = "Ngày cấp chưa đúng";
        if (I.idExpiry && I.idExpiry < (thang ? T.wDay(thang, F.any ? 4 : Math.max(...F.weeks)) : homNay)) E.idExpiry = X("erExpBad");
      }
      if (step === 2 && !F.agree) E.agree = X("erAgreeNo");
      return E;
    };
    const guiXong = (r, bao) => {
      boNhap();
      M.xong = true;
      import_app14.A.toast(X(bao), "ok");
      if (dangGui()) (0, import_man13.di)(import_app14.A.url.examReg(r.id));
    };
    const gui = (nut) => {
      if (M.ban) return;
      const luc = Date.now(), { srv: _srv, hist: _hist, ...r } = nay();
      r.info = {
        ...r.info,
        phone: String(I.phone).replace(/\D/g, ""),
        idNo: String(I.idNo || (cu && !cu.srv && coSo ? cu.info.idNo : "")).replace(/[\s.-]/g, "").toUpperCase(),
        email: I.email.trim(),
        fullName: I.fullName.trim().replace(/\s+/g, " ")
      };
      if (!vstep) {
        delete r.info.birthPlace;
        delete r.info.ethnic;
      }
      if (T.thu()) {
        const doiY = !!cu && T.want(cu) + cu.city + cu.note !== T.want(r) + r.city + r.note, status = !cu || cu.status === "fix" || cu.status === "agree" && doiY ? "received" : cu.status;
        const o = {
          ...cu || { at: luc, msg: "", place: "", date: "", time: "", fee: "", sbd: "", score: "" },
          ...r,
          status,
          upd: luc,
          hist: (cu && cu.hist || []).concat({ s: status, at: luc, note: cu ? "Học viên sửa thông tin" : "Học viên gửi thông tin" })
        };
        if (status === "received") o.ok = 0;
        if (!o.info.idNo && cu) o.info.idNo = cu.info.idNo;
        if (import_app14.A.examRegs.put(o)) guiXong(o, cu ? "erEdited" : "erSavedDemo");
        return;
      }
      M.ban = true;
      M.hong = "";
      clearTimeout(hen.current);
      ghi();
      const { exam, test, level, month, weeks, city, need, note, info } = r;
      import_app14.A.busyBtn(
        T.send("send", {
          id: r.id,
          demo: T.mau() ? "1" : "",
          edit: cu && cu.srv ? "1" : "",
          o: JSON.stringify({ exam, test, level, month, weeks, city, need, note, info })
        }).then((z) => {
          M.ban = false;
          if (z.o) T.keep(z.o);
          if (z.ok) return guiXong(z.o || r, cu && dangGui() ? "erEdited" : "erSentOk");
          if (z.error === "open") T.pull(0, true);
          ghi();
          M.hong = { st: "erLateEdit", open: "erOpen", many: "erMany", data: "erData" }[z.error || ""] || "erNet";
          ve();
        }),
        nut
      );
    };
    const toi = (0, import_react12.useRef)(0);
    (0, import_react12.useLayoutEffect)(() => {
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
        return gui(nut);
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
      ve();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "card pad stack er-wiz", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DayBuoc, { cls: "er-wsteps", L: BUOC, cur: step, tabIndex: -1, "aria-label": `Bước ${step + 1}/3: ${BUOC[step]}` }),
      M.khoiPhuc ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "er-restore", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung16.Icon, { ve: "check", s: 14 }),
          " " + X("erDraft")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "btn b-link", "data-er-reset": "", onClick: lamLai, children: cu ? "Bỏ thay đổi" : "Điền lại từ đầu" })
      ] }) : null,
      step ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "muted er-tip", children: X(step === 1 ? "erTip2" : "erTip3") }) : null,
      [buocThoiGian, buocCaNhan, buocXem][step](),
      step === 0 && !F.exam ? null : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "row er-nav", children: [
        step ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "btn b-o", "data-nav": "-1", onClick: lui, children: "Quay lại" }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "btn b-r", "data-nav": "1", onClick: (e) => tiep(e.currentTarget), children: step === 2 ? X(cu ? "erSendEdit" : "erSend") : "Tiếp tục" })
      ] })
    ] });
  }
  (0, import_man13.dangKy)("examRegNew", (id) => {
    const cu = id ? import_app14.A.examRegs.find(id) || null : null;
    if (id && (!cu || !import_app14.A.thi.OPEN.includes(cu.status))) return () => import_app14.A.views.examRegDetail(id);
    return {
      title: cu ? "Sửa đăng ký thi" : "Đăng ký thi",
      edit: () => document.querySelector(".er-wsteps li:nth-child(2).cur") ? "#/chu-giao-dien/reg-purposes" : "#/don-dang-ky-thi",
      crumb: [import_app14.A.url.examRegs(), "Đăng ký thi"],
      than: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(FormThi, { cu })
    };
  });
})();
