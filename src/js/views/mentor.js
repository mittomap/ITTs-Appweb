<<<<<<< HEAD
/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Hộp Hỏi Mentor câu này, mã nguồn: next/man/mentor/hop-hoi.ts · dấu 2ed71360187b682e */
=======
/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Hộp Hỏi Mentor câu này, mã nguồn: next/man/mentor/hop-hoi.ts · dấu bd7821fb64b81887 */
>>>>>>> origin/main
"use strict";
(() => {
  // man/mentor/gio.ts
  var A = window.App;
  var VN = 7 * 36e5;
  var TX0 = Object.fromEntries((A.MQ_TEXT || []).map((x) => [x[0], x[2]]));

  // man/mentor/hop-hoi.ts
  var { esc, icon } = A;
  var DK = "itts-mq-draft";
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    document.querySelectorAll(".mq-mw-tip").forEach((x) => {
      x.style.animation = "none";
      void x.offsetWidth;
      x.style.animation = "";
    });
  });
  var draft = () => {
    try {
      const v = JSON.parse(sessionStorage.getItem(DK) || "null");
      if (v && typeof v === "object") return { skill: v.skill || "", text: v.text || "", files: Array.isArray(v.files) ? v.files : [], want: v.want || "" };
    } catch (e) {
    }
    return { skill: "", text: "", files: [], want: "" };
  };
  var keep = (F) => {
    try {
      sessionStorage.setItem(DK, JSON.stringify(F));
    } catch (e) {
    }
  };
  var C0 = () => A.mq.cfg();
  var consentLine = () => A.mq.consent() ? A.auth && A.auth.trial ? `<p class="muted text-13 m-0 mt-0.5">${esc(A.uiTx("tryMqNote"))}</p>` : "" : `<label class="er-chk mq-consent text-13 text-ink2 mt-0.5 [&_input]:w-4.5 [&_input]:h-4.5 [&_input]:mt-0.25 [&_a]:text-inherit [&_a]:underline"><input type="checkbox" data-mqconsent><span>${H("cAgree")} <a href="${esc(T("cPolicyUrl"))}" target="_blank" rel="noopener">${H("cPolicy")}</a></span></label>`;
  var consentNudge = () => {
    const l = document.querySelector(".dlg .mq-consent");
    if (!l) {
      A.toast(T("cNeed"), { type: "warn", long: true });
      return;
    }
    l.classList.add("er-bad");
    l.scrollIntoView({ block: "center", behavior: "smooth" });
    const i = l.querySelector("input");
    if (i) i.focus({ preventScroll: true });
  };
  if (!A._mqConsentL) {
    A._mqConsentL = 1;
    document.addEventListener("change", (e) => {
      if (!e.target.matches || !e.target.matches(".dlg [data-mqconsent]")) return;
      A.mq.consentSet(e.target.checked);
      const l = e.target.closest(".mq-consent");
      if (l && e.target.checked) {
        l.classList.remove("er-bad");
        e.target.removeAttribute("aria-invalid");
        const d = document.getElementById("mqa-err");
        if (d && d.textContent === T("cNeed")) d.hidden = true;
      }
    });
  }
  var T = (k, v) => A.mq.tx(k, v);
  var H = (k, v) => esc(A.mq.tx(k, v));
  var pendFirst = () => {
    const R = A.mq.right();
    if (!R.pend || R.unl) return Promise.resolve(true);
    return A.dialog({
      cls: "dlg-sm",
      art: A.cam ? A.cam("hi", 64) : "",
      title: T("pTitle"),
      html: `<p class="muted">${H("pText", { n: R.pend })}</p>`,
      ok: T("pOk"),
      cancel: T("pGift")
    }).then((ok) => ok ? A.startMentor(true).then(() => true) : true);
  };
  var skillOf = (n) => {
    const t = String(n || "").toLowerCase(), sk = C0().skills || [];
    const g = /read|đọc/.test(t) ? "Đọc" : /listen|nghe/.test(t) ? "Nghe" : /writ|viết/.test(t) ? "Viết" : /speak|nói|pronun|phát âm/.test(t) ? "Nói" : "Ngữ pháp, từ vựng";
    return sk.includes(g) ? g : sk[0] || g;
  };
  A.mentorAsk = (x) => {
    if (A.auth && A.auth.guest) {
      A.loginDlg("mentor");
      return Promise.resolve(false);
    }
    x = x || {};
    const C = C0(), ctx = {
      where: x.where || "",
      q: String(x.q || "").replace(/\s+/g, " ").trim().slice(0, 300),
      mine: x.mine || "",
      right: x.right || "",
      opts: (Array.isArray(x.opts) ? x.opts : []).slice(0, 6).map((o) => String(o == null ? "" : o).slice(0, 160)),
      key: x.key == null ? "" : String(x.key).slice(0, 200),
      link: x.where && A.loc ? String(A.loc.hash || "").slice(0, 200) : ""
    };
    let skill = x.skill || skillOf(x.part);
    const R = A.mq.right(), free = A.mq.freeLeft(), d = A.mq.read(), queued = !!A.mq.mine(d);
    const zoom = R.ok && C.on !== false && !!A.mq.nowSlot() && !queued && !A.mq.late(""), trial = !R.text, canSend = R.text || free > 0;
    let text = "";
    const box = `<div class="mqa-ctx">${A.mq.ctxHTML(ctx)}</div>`;
    const inp = canSend ? `<label class="vh" for="mqa-text">${H("fText")}</label><textarea id="mqa-text" class="write" rows="3" maxlength="800" placeholder="${esc(C.qPh || "")}"></textarea><p class="mq-err" id="mqa-err" role="alert" hidden></p>` : "";
    const buy = R.text ? "" : `<div class="mqa-buy flex gap-2 items-start px-3 py-2.5 rounded-12 bg-soft2 border border-line text-ink text-14 mt-2.5 [&_b]:text-inherit">${icon.chat(16)}<span>${R.pend ? H("aPend", { n: R.pend }) : (R.gift ? H("aGift") : esc(C.qBuy || "")) + " " + (free > 0 ? H("aFree", { n: free }).replace(String(free), "<b>" + free + "</b>") : H("aFreeOut"))}</span></div>`;
    const use = R.ok || R.text ? `<p class="muted mqa-use text-13 mt-2">${R.unl ? H("aUnl", { goi: A.mentorGoi(R.M.unl), n: R.M.uLeft }) : R.text ? H("aSes", { n: R.left }) : H("aGiftUse", { n: R.left })}${queued ? " " + H("aQueued") : !zoom && C.on !== false && canSend ? " " + H("aOff", { next: A.mq.askTxt() }) : ""}</p>` : "";
    const btns = `${canSend ? `<button class="btn ${zoom || !R.text ? "b-o" : "b-r"}" data-dlg="send">${icon.chat(16)} ${H(trial ? "bTrial" : "bSend")}</button>` : ""}${zoom ? `<button class="btn b-r" data-dlg="zoom">${icon.video(16)} ${H("bZoom")}</button>` : ""}` + (R.pend && !R.unl ? `<button class="btn b-r" data-dlg="start">${H("bStart")}</button>` : !R.text ? `<button class="btn ${zoom ? "b-o" : "b-r"}" data-dlg="shop">${H("bShop")}</button>` : "");
    const onIn = (e) => {
      if (e.target.id === "mqa-text") text = e.target.value;
    };
    const guard = (e) => {
      const b = e.target.closest && e.target.closest('.dlg-mqa [data-dlg="send"],.dlg-mqa [data-dlg="zoom"]');
      if (!b) return;
      const noC = !A.mq.consent();
      if (!noC && text.trim().length >= 5) return;
      e.stopPropagation();
      e.preventDefault();
      const m = document.getElementById("mqa-err");
      if (m) {
        m.hidden = false;
        m.textContent = T(text.trim().length < 5 ? "eShort" : "cNeed");
      }
      if (noC && text.trim().length >= 5) {
        consentNudge();
        return;
      }
      const t = document.getElementById("mqa-text");
      if (t) t.focus();
    };
    document.addEventListener("input", onIn);
    document.addEventListener("click", guard, true);
    setTimeout(() => {
      const t = document.getElementById("mqa-text");
      if (t) t.focus();
    }, 60);
    return A.dialog({
      cls: "dlg-mqa",
      art: `<div class="mup-head flex items-center gap-3">${A.cam ? A.cam(R.ok || R.text ? "hi" : "think", 56) : ""}<div class="cb-badge">${icon.chat(14)} ${H("aBadge")}</div>${A.adminMode && A.adminMode() ? `<span class="inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer" role="button" tabindex="0" data-dlg="adm" data-admat="#/khung-gio-mentor" title="Sửa chữ của hộp hỏi trong trình soạn">${icon.pen(13)} Sửa</span>` : ""}</div>`,
      title: x.title || C.qBtn || T("aBadge"),
      html: `${box}${inp}${buy}${use}${canSend || zoom ? consentLine() : ""}<div class="dlg-acts mqa-acts mt-3.5 flex-wrap">${btns}</div>`
    }).then((v) => {
      document.removeEventListener("input", onIn);
      document.removeEventListener("click", guard, true);
      if (!x.skill && !x.part) skill = skillOf(text);
      const q = { skill, text: text.trim(), files: [], ctx, from: ctx.where || ctx.q ? "lesson" : "text" };
      if (v === "send") sendAsk(q, trial, T("tAsked", { next: A.mq.askTxt() }));
      else if (v === "zoom")
        pendFirst().then((go) => {
          if (!go) return;
          const r = A.mq.join(q);
          if (r.err) A.toast(r.err, "err");
          else {
            A.loc.hash = "#/hoi-mentor";
            A.mq.sent().then((ok) => A.auth && A.auth.trial ? baoThu() : ok ? A.toast(T("tQueued"), "ok") : notSent(q));
          }
        });
      else if (v === "start") A.startMentor();
      else if (v === "shop") {
        try {
          sessionStorage.setItem(DK, JSON.stringify({ skill, text: (ctx.where ? ctx.where + (ctx.q ? ": " + ctx.q : "") + "\n" : "") + text.trim(), files: [] }));
        } catch (e) {
        }
        A.showShop("mentor");
      }
      return v;
    });
  };
  var notSent = (q) => {
    const F = draft();
    if (!String(F.text || "").trim()) {
      F.text = A.mq.noQ(q.text) ? "" : q.text;
      F.skill = q.skill || "";
      F.files = (q.files || []).slice();
      F.want = q.want || "";
      keep(F);
    }
    if (!A.mq.net().err) A.toast(T("tNotSent"), { type: "warn", long: true, key: "mq-notsent" });
    if (A.hoiMentor.khiTra) A.hoiMentor.khiTra();
  };
  var baoThu = () => A.toast(A.uiTx("tryMqNote"), { type: "info", long: true, key: "thu-gui" });
  var sendAsk = (q, trial, done) => {
    A.mq.ask(Object.assign(q, { trial }));
    if (A.auth && A.auth.trial) {
      baoThu();
      return Promise.resolve(true);
    }
    if (trial) A.mq.useFree();
    return A.mq.sent().then((ok) => {
      if (ok) {
        A.toast(done, "ok");
        return true;
      }
      if (trial) A.mq.backFree();
      notSent(q);
      return false;
    });
  };
  var textDlg = (title, val, withFile, ok, note) => {
    let text = val || "";
    const fl = [];
    const onIn = (e) => {
      if (e.target.id === "mqk-text") text = e.target.value;
    };
    const onCh = (e) => {
      if (!e.target.matches || !e.target.matches("[data-mqkfile]")) return;
      [...e.target.files || []].filter((f) => f.size <= 10 * 1048576).slice(0, 3 - fl.length).forEach((f) => fl.push({ name: f.name, size: f.size, type: f.type }));
      const o = document.getElementById("mqk-files");
      if (o) o.innerHTML = fl.map((f) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)}</span>`).join("");
    };
    document.addEventListener("input", onIn);
    document.addEventListener("change", onCh);
    setTimeout(() => {
      const t = document.getElementById("mqk-text");
      if (t) {
        t.focus();
        t.setSelectionRange(t.value.length, t.value.length);
      }
    }, 60);
    return A.dialog({
      cls: "dlg-mqa",
      title,
      html: `<label class="vh" for="mqk-text">${esc(title)}</label>${note ? `<div class="mqa-buy flex gap-2 items-start px-3 py-2.5 rounded-12 bg-soft2 border border-line text-ink text-14 mt-2.5 [&_b]:text-inherit">${icon.chat(16)}<span>${esc(note)}</span></div>` : ""}<textarea id="mqk-text" class="write" rows="4" maxlength="800">${esc(val || "")}</textarea>${withFile ? `<div class="flex flex-wrap gap-2 items-center"><span id="mqk-files" class="mq-files flex flex-wrap gap-1.5"></span><label class="btn btn-sm b-o cursor-pointer relative">${icon.clip(16)} ${H("kAttach")}<input type="file" class="vh" data-mqkfile multiple accept="image/*,.pdf,.doc,.docx"></label></div>` : ""}`,
      ok,
      cancel: T("fCancel")
    }).then((v) => {
      document.removeEventListener("input", onIn);
      document.removeEventListener("change", onCh);
      return v ? { text: text.trim(), files: fl } : null;
    });
  };
  A.hoiMentor = { nhap: draft, luuNhap: keep, khiTra: null, hop: textDlg, gui: sendAsk, chuaGui: notSent, batDauTruoc: pendFirst };
})();
