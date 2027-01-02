/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Hàng chờ Hỏi Mentor, mã nguồn: next/man/mentor/index.ts · dấu e67b666e2edffb04 */
"use strict";
(() => {
  // man/mentor/gio.ts
  var A = window.App;
  var KEY = "itts-mentor-q";
  var FORCE = "itts-mq-force";
  var MIN = 6e4;
  var cfg = () => A.mqCfg && A.mqCfg() || A.MENTOR_ROOM || {};
  var pad = (n) => String(n).padStart(2, "0");
  var VN = 7 * 36e5;
  var vd = (t) => new Date(+t + VN);
  var vday = (t = Date.now()) => vd(t).toISOString().slice(0, 10);
  var today = () => vday(Date.now());
  var hm = (t) => {
    const d = vd(t);
    return pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes());
  };
  var at = (day, s) => {
    const [h, m] = String(s || "0:0").split(":").map((x) => +x || 0);
    return Date.parse(day + "T00:00:00Z") - VN + (h * 60 + m) * MIN;
  };
  var WD = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  var TX0 = Object.fromEntries((A.MQ_TEXT || []).map((x) => [x[0], x[2]]));
  var tx = (k, v) => {
    const T = cfg().text || {}, s = String((T[k] != null ? T[k] : TX0[k]) || "");
    return v ? s.replace(/\{(\w+)\}/g, (m, n) => n in v ? v[n] : m) : s;
  };
  var dayTxt = (t) => {
    if (vday(t) === today()) return tx("today");
    const d = vd(t);
    return WD[d.getUTCDay()] + ", " + pad(d.getUTCDate()) + "/" + pad(d.getUTCMonth() + 1);
  };
  var when = (t) => {
    if (!t) return "";
    const d = vd(t);
    return hm(t) + (vday(t) === today() ? "" : " " + pad(d.getUTCDate()) + "/" + pad(d.getUTCMonth() + 1));
  };
  var isDemo = () => A.rule ? A.rule("demoAccount") !== false : !A.RULES || A.RULES.demoAccount !== false;

  // man/mentor/chuong.ts
  var say = (t) => {
    if (cfg().speak === false || !t || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(String(t)), v = speechSynthesis.getVoices().find((x) => /^vi/i.test(x.lang));
      u.lang = "vi-VN";
      if (v) u.voice = v;
      u.rate = 1;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {
    }
  };
  var AC = null;
  var ac = () => {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state !== "running") AC.resume();
    } catch (e) {
      AC = null;
    }
    return AC;
  };
  var CHIME = "assets/mentor/chuong.mp3";
  var CLIP = {};
  var PLAYING = [];
  var TIENG = 0;
  var clip = (url2) => {
    const C = ac(), T = TIENG;
    if (!C || C.state !== "running") return;
    if (!CLIP[url2])
      CLIP[url2] = fetch(url2).then((r) => {
        if (!r.ok) throw new Error("http");
        return r.arrayBuffer();
      }).then((a) => new Promise((ok, no) => C.decodeAudioData(a, ok, no))).catch((e) => {
        delete CLIP[url2];
        throw e;
      });
    CLIP[url2].then((b) => {
      if (T !== TIENG || C.state !== "running") return;
      const s = C.createBufferSource();
      s.buffer = b;
      s.connect(C.destination);
      s.start();
      PLAYING.push(s);
      s.onended = () => {
        const i = PLAYING.indexOf(s);
        if (i >= 0) PLAYING.splice(i, 1);
      };
    }).catch(() => {
    });
  };
  var turnUrl = (last) => String(cfg()[last ? "lastSound" : "turnSound"] || "").trim() || "assets/mentor/" + (last ? "goi-cuoi" : "toi-luot") + (cfg().hvVoice === "nam" ? "-nam" : "") + ".mp3";
  var stopRing = () => {
    TIENG++;
    PLAYING.splice(0).forEach((x) => {
      try {
        x.stop();
      } catch (e) {
      }
    });
  };
  var ring = (first, last) => {
    clip(first && cfg().speak !== false ? turnUrl(last) : CHIME);
    try {
      navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 400]);
    } catch (e) {
    }
  };

  // man/mentor/zoom.ts
  var ZCONN = "";
  var zoom = /* @__PURE__ */ (() => {
    let zc = null, ZU = {};
    const ver = () => String(cfg().zoomVer || "6.10.5").replace(/[^\d.]/g, "") || "6.10.5";
    const js = (src) => new Promise((ok, no) => {
      if ([...document.scripts].some((x) => x.src === src)) return ok();
      const t = document.createElement("script");
      t.src = src;
      t.onload = () => ok();
      t.onerror = () => no(new Error("load"));
      document.head.appendChild(t);
    });
    const ACS = [];
    const patch = () => {
      if (window.__mqPatched) return;
      window.__mqPatched = 1;
      try {
        const P = HTMLMediaElement.prototype, play0 = P.play;
        P.play = function() {
          try {
            if (this.tagName === "VIDEO" && !this.hasAttribute("playsinline")) {
              this.setAttribute("playsinline", "");
              this.setAttribute("webkit-playsinline", "");
              this.playsInline = true;
            }
            if (this.tagName === "VIDEO" && !this.__mqFs) {
              this.__mqFs = 1;
              this.addEventListener("webkitendfullscreen", () => {
                const v = this;
                setTimeout(() => {
                  try {
                    if (v.isConnected && v.paused) v.play().catch(() => {
                    });
                  } catch (e) {
                  }
                }, 50);
              });
            }
          } catch (e) {
          }
          return play0.apply(this, arguments);
        };
      } catch (e) {
      }
      try {
        const AC2 = window.AudioContext || window.webkitAudioContext;
        if (AC2) {
          const W = function(...a) {
            const c = new AC2(...a);
            ACS.push(c);
            return c;
          };
          W.prototype = AC2.prototype;
          Object.setPrototypeOf(W, AC2);
          window.AudioContext = W;
          if (window.webkitAudioContext) window.webkitAudioContext = W;
        }
      } catch (e) {
      }
    };
    const joinBtn = (el) => el && el.querySelector('button[aria-label="Kết nối âm thanh"], button[aria-label="Join Audio"], [title="Kết nối âm thanh"], [title="Join Audio"]');
    const unlock = (el) => {
      ACS.forEach((c) => {
        try {
          if (c.state !== "running") c.resume();
        } catch (e) {
        }
      });
      document.querySelectorAll("audio").forEach((a) => {
        try {
          if (a.paused) a.play().catch(() => {
          });
        } catch (e) {
        }
      });
      const b = joinBtn(el);
      if (b) {
        try {
          b.click();
        } catch (e) {
        }
      }
    };
    const soundBar = (el, c0) => {
      let bar = null;
      const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent);
      const need = () => !!joinBtn(el) || ios && ACS.some((c) => c.state === "suspended");
      const tick2 = () => {
        if (zc !== c0 || !el.isConnected) {
          if (bar) bar.remove();
          clearInterval(T);
          return;
        }
        if (need()) {
          if (!bar) {
            bar = document.createElement("div");
            bar.className = "mq-snd";
            bar.setAttribute("role", "alert");
            bar.setAttribute("data-keep", "");
            bar.innerHTML = `<span class="inline-flex flex-none">${A.icon.volume ? A.icon.volume(20) : ""}</span><span class="flex-1 min-w-45">${A.esc(tx("zSound"))}</span><button type="button" class="${ADM ? "qtr-btn pri" : "btn b-r"}">${A.esc(tx("zSoundBtn"))}</button>`;
            bar.querySelector("button").addEventListener("click", () => {
              unlock(el);
              setTimeout(tick2, 600);
              if (!ADM && cfg().autoAV !== false)
                setTimeout(() => {
                  if (zc === c0) setAV(c0, el, true);
                }, 1500);
            });
          }
          if (bar.nextSibling !== el && el.parentNode) el.parentNode.insertBefore(bar, el);
        } else if (bar) {
          bar.remove();
          bar = null;
        }
      };
      const T = setInterval(tick2, 1e3);
      setTimeout(tick2, 1500);
    };
    const KEEP = ["Kết nối âm thanh", "Tắt tiếng", "Bật tiếng", "Bắt đầu video", "Dừng video", "Join Audio", "Mute", "Unmute", "Start Video", "Stop Video"];
    const keepB = (b) => {
      const l = (b.getAttribute("aria-label") || b.getAttribute("title") || "").trim();
      return KEEP.includes(l) || /micrô|microphone|camera/i.test(l) || /(bắt đầu|bật|start|dừng|tắt|stop)\b[^,]*(video|âm thanh|audio)/i.test(l);
    };
    const trim = (el) => {
      if (cfg().zoomTrim === false) return;
      const B = [...el.querySelectorAll("button")], k = B.find(keepB);
      if (!k) return;
      let bar = k.parentElement;
      while (bar && bar !== el && bar.querySelectorAll("button").length < 4) bar = bar.parentElement;
      if (bar && bar !== el)
        [...bar.children].forEach((c) => {
          const keep = [...c.querySelectorAll("button")].concat(c.tagName === "BUTTON" ? [c] : []).some(keepB);
          const want = keep ? "" : "none";
          if (c.style.display !== want) c.style.display = want;
        });
      el.querySelectorAll('[aria-label^="thumbnail-"]').forEach((t) => {
        const p = t.parentElement;
        if (p && p.style.display !== "none") p.style.display = "none";
      });
      const top = el.getBoundingClientRect().top;
      el.querySelectorAll('button, [role="button"]').forEach((b) => {
        if (keepB(b) || b.style.display === "none") return;
        const r = b.getBoundingClientRect(), l = camLbl(b);
        if (r.height && r.top - top < 64 || HEAD_RX.test(l)) b.style.display = "none";
      });
    };
    const HEAD_RX = /thông tin cuộc họp|meeting info|bảo mật|security|chế độ xem|^view$|bố cục|layout|gallery|speaker view|người nói|xem dạng lưới/i;
    let AV = { img: "", mentor: "" };
    const avIni = (n) => String(n || "").replace(/\s*\(\d{3,6}\)\s*$/, "").trim().split(/\s+/).slice(-2).map((w) => w.charAt(0)).join("").toUpperCase() || "?";
    const avSrc = (n) => {
      const cs = getComputedStyle(document.documentElement), bg = cs.getPropertyValue("--redT").trim() || "#FDE8EA", fg = cs.getPropertyValue("--redI").trim() || "#B3121D";
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="60" fill="${bg}"/><text x="60" y="60" dy=".35em" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-size="40" font-weight="600" letter-spacing="1" fill="${fg}">${A.esc(avIni(n))}</text></svg>`
      ) + "#mqav";
    };
    const bare = (n) => String(n || "").replace(/\s*\(\d{3,6}\)\s*$/, "").trim();
    let HOSTS = null, AVS = {};
    const isMentor = (n) => {
      if (AV.mentor && bare(n) === bare(AV.mentor)) return true;
      if (/\(\d{3,6}\)\s*$/.test(n)) return false;
      if (!HOSTS) {
        try {
          HOSTS = (zc && zc.getAttendeeslist ? zc.getAttendeeslist() || [] : []).filter((x) => x.isHost).map((x) => x.userName || x.displayName);
        } catch (e) {
          HOSTS = [];
        }
      }
      return HOSTS.includes(n);
    };
    const avFor = (n) => AV.img && isMentor(n) ? AV.img : AVS[n] || (AVS[n] = avSrc(n));
    const PIN_RX = /^(Xóa ghim|Bỏ ghim|Remove pin|Unpin|Xóa làm nổi bật|Bỏ làm nổi bật|Remove spotlight)$/i;
    const appAv = (el) => {
      const tiles = [...el.querySelectorAll(`[aria-label$="'s Avatar"]`)], bgc = getComputedStyle(document.documentElement).getPropertyValue("--redT").trim() || "#FDE8EA";
      HOSTS = null;
      AVS = {};
      tiles.forEach(
        (t) => t.querySelectorAll('button, [role="button"]').forEach((b) => {
          if (PIN_RX.test(A.ngat.bo(b.textContent).trim())) {
            t.dataset.mqpin = "1";
            if (b.style.display !== "none") b.style.display = "none";
          }
        })
      );
      const by = {};
      tiles.forEach((t) => {
        const k = t.getAttribute("aria-label");
        (by[k] = by[k] || []).push(t);
      });
      Object.keys(by).forEach((k) => {
        const L = by[k], show = (t) => {
          if (t.dataset.mqdup) {
            t.style.display = "";
            delete t.dataset.mqdup;
          }
        };
        if (L.length < 2 || !L.every((t) => t.dataset.mqpin)) {
          L.forEach(show);
          return;
        }
        const A0 = L.map((t) => {
          const r = t.getBoundingClientRect();
          return { t, a: r.width * r.height };
        });
        if (A0.every((x) => !x.a) && L.every((t) => !t.dataset.mqdup)) return;
        L.forEach(show);
        const M = L.map((t) => {
          const r = t.getBoundingClientRect();
          return { t, a: r.width * r.height };
        });
        if (M.every((x) => !x.a)) return;
        const keep = M.reduce((a, b) => b.a > a.a ? b : a).t;
        L.forEach((t) => {
          if (t !== keep) {
            t.dataset.mqdup = "1";
            t.style.display = "none";
          }
        });
      });
      tiles.forEach((t) => {
        if (t.dataset.mqdup) return;
        const n = t.getAttribute("aria-label").replace(/'s Avatar$/, ""), src = avFor(n), sz = Math.round(Math.max(44, Math.min(104, (t.clientWidth || 300) * 0.22)));
        const im = t.querySelector('img[alt="avatar of user"]');
        if (im) {
          if (im.getAttribute("src") !== src) {
            im.setAttribute("src", src);
            im.onerror = () => {
              im.onerror = null;
              im.setAttribute("src", avSrc(n));
            };
          }
          if (im.dataset.mqsz !== String(sz)) {
            im.dataset.mqsz = String(sz);
            Object.assign(im.style, { width: sz + "px", height: sz + "px", maxWidth: "none", borderRadius: "50%", objectFit: "cover", background: bgc });
          }
          return;
        }
        [...t.children].forEach((c) => {
          if (c.children.length || !(c.textContent || "").trim().startsWith(bare(n)) || c.dataset.mqav === src + sz) return;
          c.dataset.mqav = src + sz;
          Object.assign(c.style, {
            paddingTop: sz + 10 + "px",
            backgroundImage: `url("${src}")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center top",
            backgroundSize: `${sz}px ${sz}px`,
            fontSize: "13px",
            fontWeight: "600",
            maxWidth: "90%",
            textAlign: "center",
            color: "rgba(255,255,255,.85)"
          });
        });
      });
    };
    const CAM_ON = /(bắt đầu|bật|start)\b[^,]*video/i, CAM_OFF = /(dừng|tắt|stop)\b[^,]*video/i;
    const camLbl = (b) => (b.getAttribute("aria-label") || b.getAttribute("title") || "").trim();
    const camBtn = (el, on) => [...el.querySelectorAll("button")].find((b) => (on ? CAM_ON : CAM_OFF).test(camLbl(b)));
    const setAV = (c, el, on, mic) => {
      if (mic !== false) {
        try {
          Promise.resolve(c.mute(!on)).catch(() => {
          });
        } catch (e) {
        }
      }
      const b = camBtn(el, on);
      if (b) {
        try {
          b.click();
        } catch (e) {
        }
      }
      return !!b || !!camBtn(el, !on);
    };
    let tipObs = null;
    const TIP_RX = /ứng dụng đang truy cập nội dung|apps that are accessing your meeting content/i;
    const tipCheck = (n) => {
      if (!n || n.nodeType !== 1) return;
      const L = n.getAttribute("role") === "tooltip" ? [n] : n.querySelectorAll ? n.querySelectorAll('[role="tooltip"]') : [];
      L.forEach((t) => {
        if (TIP_RX.test(A.ngat.bo(t.textContent))) t.style.setProperty("display", "none", "important");
      });
    };
    let tipEnd = 0, tipT = 0;
    const tipHide = () => {
      tipEnd = Date.now() + 4e4;
      if (!tipObs && window.MutationObserver) {
        tipObs = new MutationObserver((M) => M.forEach((m) => m.addedNodes.forEach(tipCheck)));
        tipObs.observe(document.body, { childList: true, subtree: true });
      }
      if (!tipT)
        tipT = window.setInterval(() => {
          tipCheck(document.body);
          if (Date.now() > tipEnd) {
            clearInterval(tipT);
            tipT = 0;
            if (tipObs) {
              tipObs.disconnect();
              tipObs = null;
            }
          }
        }, 500);
    };
    const load2 = () => {
      patch();
      if (window.ZoomMtgEmbedded) return Promise.resolve();
      const v = ver(), b = "https://source.zoom.us/" + v + "/lib/vendor/";
      return ["react", "react-dom", "redux", "redux-thunk", "lodash", "react-redux"].reduce((p, n) => p.then(() => js(b + n + ".min.js")), Promise.resolve()).then(() => js("https://source.zoom.us/zoom-meeting-embedded-" + v + ".min.js"));
    };
    return {
      demo: () => !api(),
      /* Điện thoại, máy tính bảng (kể cả iPad báo là Mac): mở bằng app Zoom. Cửa sổ máy tính hẹp vẫn nhúng trong trang */
      mobile: () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent),
      /* Lỗi nhúng Zoom: { code, why } để báo đúng cho học viên và ghi lại cho admin (A.mq.zoom.last) */
      why: (err) => {
        const code = err && (err.errorCode != null ? err.errorCode : err.code != null ? err.code : err.message === "load" ? "load" : "");
        const r = String(err && (err.reason || err.message || err.type) || err || "").slice(0, 160);
        const k = String(code) === "3008" || /not started|chưa bắt đầu/i.test(r) ? "notStarted" : String(code) === "load" ? "load" : /signature|3712|3705|124/i.test(r + " " + code) ? "sig" : "other";
        const o = { code: String(code || ""), reason: r, kind: k, at: Date.now() };
        try {
          localStorage.setItem("itts-mq-zerr", JSON.stringify(o));
        } catch (e) {
        }
        try {
          console.warn("[Hỏi Mentor] Zoom không nhúng được", o, err);
        } catch (e) {
        }
        return o;
      },
      last: () => {
        try {
          return JSON.parse(localStorage.getItem("itts-mq-zerr") || "null");
        } catch (e) {
          return null;
        }
      },
      /* el: khung chứa; t: vé; onEnd: Zoom báo đã rời phòng hoặc phòng đóng */
      /* opt: { img: ảnh thật của Mentor (có thể trống), mentor: tên Mentor } để vẽ ô Mentor khi tắt camera */
      join: (el, t, name, onEnd, opt) => load2().then(async () => {
        AV = { img: opt && opt.img || "", mentor: opt && opt.mentor || "" };
        try {
          if (window.ZoomMtgEmbedded.destroyClient) window.ZoomMtgEmbedded.destroyClient();
        } catch (e) {
        }
        zc = window.ZoomMtgEmbedded.createClient();
        const cap = () => Math.max(320, Math.min(Number(cfg().zoomW) || 640, el.clientWidth || 640));
        const w = cap();
        const pp = { popper: { disableDraggable: true, anchorElement: el, anchorReference: "anchorEl", placement: "bottom" } };
        const pop = { setting: pp, participants: pp, chat: pp, meeting: pp, invite: pp, callMe: pp, activeApps: pp };
        const vsz = (x) => ({ width: x, height: x < 480 ? Math.max(280, Math.round(x * 9 / 8)) : Math.round(x * 9 / 16) });
        tipHide();
        await zc.init({
          zoomAppRoot: el,
          language: "vi-VN",
          patchJsMedia: true,
          leaveOnPageUnload: true,
          customize: {
            meetingInfo: [],
            /* ẩn bảng thông tin cuộc họp (số phòng, mật mã, link mời): không ai thấy để vào phòng ngoài app */
            video: {
              isResizable: false,
              viewSizes: { default: vsz(w) },
              defaultViewType: "speaker"
            },
            ...pop
          }
        });
        zc.on("connection-change", (p) => {
          if (p && p.state === "Closed" && onEnd) onEnd();
        });
        try {
          if (window.ResizeObserver && zc.updateVideoOptions) {
            let rzT = 0, lw = w;
            new ResizeObserver(() => {
              clearTimeout(rzT);
              rzT = window.setTimeout(() => {
                const w2 = cap();
                if (Math.abs(w2 - lw) < 24) return;
                lw = w2;
                try {
                  zc.updateVideoOptions({ viewSizes: { default: vsz(w2) } });
                } catch (e) {
                }
              }, 200);
            }).observe(el);
          }
        } catch (e) {
        }
        ZU = {};
        ["user-added", "user-removed", "user-updated"].forEach((ev) => {
          try {
            zc.on(ev, (p) => {
              try {
                (Array.isArray(p) ? p : p ? [p] : []).forEach((u) => {
                  if (!u || u.userId == null) return;
                  if (ev === "user-removed") delete ZU[u.userId];
                  else ZU[u.userId] = Object.assign(ZU[u.userId] || {}, u);
                });
              } catch (e) {
              }
              subs.forEach((f) => {
                try {
                  f();
                } catch (e) {
                }
              });
            });
          } catch (e) {
          }
        });
        await zc.join(
          Object.assign({ signature: t.signature, meetingNumber: t.meetingNumber, password: t.password || "", userName: name }, t.zak ? { zak: t.zak } : {})
        );
        const c0 = zc, pinT = { id: null, t: 0 };
        const pin = () => {
          if (zc !== c0) return;
          try {
            const me = zc.getCurrentUser(), L = (zc.getAttendeeslist() || []).filter((u) => u && me && u.userId !== me.userId && !u.bHold && !u.isHold);
            const o = L.find((u) => u.bVideoOn) || L[0];
            if (!o || !zc.addPin) return;
            let P = [];
            try {
              P = zc.getPinList ? zc.getPinList() || [] : pinT.id != null ? [pinT.id] : [];
            } catch (e) {
              P = [];
            }
            if (P[0] === o.userId) return;
            Promise.resolve(zc.addPin(o.userId)).then(() => {
              pinT.id = o.userId;
            }).catch(() => {
            });
          } catch (e) {
          }
        };
        try {
          await Promise.resolve(zc.setViewType && zc.setViewType("speaker"));
        } catch (e) {
        }
        let pT = 0;
        const kick = () => {
          clearTimeout(pT);
          pT = window.setTimeout(() => {
            if (zc === c0) poll(true);
          }, 300);
        };
        soundBar(el, c0);
        {
          let tT = 0;
          const go = () => {
            cancelAnimationFrame(tT);
            tT = requestAnimationFrame(() => {
              trim(el);
              appAv(el);
            });
          };
          try {
            new MutationObserver(go).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
          } catch (e) {
          }
          try {
            if (window.ResizeObserver) new ResizeObserver(go).observe(el);
          } catch (e) {
          }
          trim(el);
          appAv(el);
        }
        {
          let want = null, busy = 0, tries = 0, avFix = 0;
          const avT = setInterval(() => {
            if (zc !== c0 || !el.isConnected) {
              clearInterval(avT);
              return;
            }
            if (cfg().autoAV === false || busy) return;
            const d = read(), on = !ADM ? true : !!HB && d.list.some((x) => x.room === HB && (x.status === "call" || x.status === "in"));
            if (on !== want) {
              busy = 1;
              setTimeout(
                () => {
                  busy = 0;
                  if (zc !== c0) return;
                  if (setAV(c0, el, on, tries === 0) || ++tries > 20) {
                    want = on;
                    tries = 0;
                    avFix = 4;
                  }
                },
                ADM ? 0 : 1200
              );
            } else if (avFix > 0) {
              avFix--;
              if (avFix === 0 && camBtn(el, want)) {
                const b = camBtn(el, want);
                try {
                  b.click();
                } catch (e) {
                }
              }
            }
          }, 1e3);
        }
        ZCONN = "Connected";
        try {
          zc.on("connection-change", (p) => {
            if (zc !== c0) return;
            ZCONN = String(p && p.state || "");
            kick();
          });
        } catch (e) {
        }
        pin();
        ["user-added", "user-removed", "user-updated"].forEach((ev) => {
          try {
            zc.on(ev, () => {
              clearTimeout(pinT.t);
              pinT.t = window.setTimeout(pin, 400);
              if (ev !== "user-updated") kick();
            });
          } catch (e) {
          }
        });
      }),
      leave: () => {
        const c = zc;
        zc = null;
        ZU = {};
        const kill = () => {
          try {
            if (!zc && window.ZoomMtgEmbedded && window.ZoomMtgEmbedded.destroyClient) window.ZoomMtgEmbedded.destroyClient();
          } catch (e) {
          }
        };
        return c ? Promise.resolve().then(() => c.leaveMeeting()).catch(() => {
        }).then(kill) : Promise.resolve(kill());
      },
      /* Khung Zoom đã thật sự vẽ ra trong trang (có hình, có kích thước) */
      shown: (el) => !!(el && el.isConnected && el.offsetHeight > 60 && el.querySelector('video, canvas, [class*="video"], [class*="Video"]')),
      on: () => !!zc,
      /* Chủ trì điều hành từ nút của app (không bấm trong giao diện Zoom): danh sách người trong cuộc họp và phòng chờ, cho vào, mời ra, tắt mic */
      me: () => {
        try {
          return zc ? zc.getCurrentUser() : null;
        } catch (e) {
          return null;
        }
      },
      conn: () => zc ? ZCONN || "Connected" : "",
      people: () => {
        if (!zc) return [];
        let me = null, L = [];
        try {
          me = zc.getCurrentUser();
        } catch (e) {
        }
        try {
          L = (zc.getAttendeeslist() || []).slice();
        } catch (e) {
          L = [];
        }
        const ids = {};
        L.forEach((u) => {
          ids[u.userId] = 1;
        });
        Object.keys(ZU).forEach((k) => {
          const u = ZU[k];
          if (!ids[u.userId]) L.push(u);
          else {
            const x = L.find((y) => y.userId === u.userId);
            if (x && u.bHold != null && x.bHold == null && x.isHold == null) x.bHold = u.bHold;
          }
        });
        return L.filter((u) => !me || u.userId !== me.userId).map((u) => ({
          id: u.userId,
          name: u.userName || u.displayName || "",
          hold: !!(u.isHold || u.bHold),
          muted: !!u.muted,
          host: !!u.isHost
        }));
      },
      admit: (id) => zc ? Promise.resolve().then(() => zc.admit(id)) : Promise.resolve(),
      expel: (id) => zc ? Promise.resolve().then(() => zc.expel(id)) : Promise.resolve(),
      mute: (id) => zc ? Promise.resolve().then(() => zc.mute(true, id)) : Promise.resolve(),
      muteAll: () => zc ? Promise.resolve().then(() => zc.muteAll(true)) : Promise.resolve(),
      /* Người trong Zoom khớp với học viên trong hàng (theo tên học viên dùng khi vào phòng) */
      /* Khớp chắc chắn theo mã lượt trong tên ('… (4821)'): chỉ dùng kết quả này để tự cho vào */
      byCode: (code, list) => code ? (list || []).find((u) => String(u.name || "").includes("(" + code + ")")) || null : null,
      match: (name, list) => {
        const n = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
        const k = n(name);
        return k ? (list || []).find((u) => n(u.name) === k || n(u.name).startsWith(k + " ")) || null : null;
      }
    };
  })();

  // man/mentor/hang-cho.ts
  var url = () => {
    if (A.auth && A.auth.trial) return "";
    const u = String(cfg().api || "").trim();
    return /^https:\/\/[^\s]+$/.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u + "/") ? u : "";
  };
  var RS = {};
  var SEQ = {
    n: 0,
    mut: 0
  };
  var PROBE = { u: "", st: "", at: 0, run: 0, off: 0, gap: 5e3, n: 0 };
  var nhip = () => {
    const cap = /^#\/hoi-mentor/.test(A.loc && A.loc.hash || "") || window.ITTS_ADMIN ? 15e3 : 6e4;
    return Math.min(cap, 5e3 * Math.pow(2, Math.max(0, PROBE.off - 1))) * (0.8 + Math.random() * 0.4);
  };
  var probe = () => {
    const u = url();
    if (!u) return;
    if (PROBE.u === u && (PROBE.st === "ok" || PROBE.run || Date.now() - PROBE.at < (PROBE.st === "off" ? PROBE.gap : 3e5))) return;
    if (PROBE.u && PROBE.u !== u) RS = {};
    const lan = PROBE.n = (PROBE.n || 0) + 1, mine0 = () => PROBE.u === u && PROBE.n === lan;
    Object.assign(PROBE, {
      u,
      st: PROBE.u === u && PROBE.st === "off" ? "off" : "wait",
      at: Date.now(),
      run: 1
    });
    const tell = () => subs.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
    setTimeout(() => {
      if (mine0() && PROBE.run && PROBE.st === "wait") {
        PROBE.st = "off";
        RS.net = false;
        tell();
      }
    }, 12e3);
    const ac2 = window.AbortController ? new AbortController() : null, acT = ac2 ? setTimeout(() => ac2.abort(), 25e3) : 0;
    let tk = null;
    fetch(u + (u.includes("?") ? "&" : "?") + "action=mentor_ping", ac2 ? { signal: ac2.signal } : {}).then((r) => r.json()).then((j) => {
      if (j && typeof j.tok === "string") tk = j.tok;
      return j && j.ok && "zoom" in j && "key" in j ? "ok" : j && j.ok ? "no" : "off";
    }).catch(() => "off").then((st) => {
      clearTimeout(acT);
      if (!mine0()) return;
      const da = PROBE.st === "ok";
      if (st === "off" && !da) {
        PROBE.off++;
        PROBE.gap = nhip();
      } else PROBE.off = 0;
      Object.assign(PROBE, { st: da ? "ok" : st, at: Date.now(), run: 0 });
      if (st === "ok") {
        setTimeout(guiBu, 0);
        if (tk != null) RS.tok = tk;
        RS.net = true;
        setTimeout(() => poll(true), 0);
      } else if (st === "off" && !da) RS.net = false;
      tell();
    });
  };
  var thuLai = () => {
    if (PROBE.run || PROBE.st !== "off") return;
    PROBE.off = 0;
    PROBE.at = 0;
    probe();
  };
  var api = () => {
    const u = url();
    if (!u) return "";
    if (PROBE.u !== u || PROBE.st !== "ok") {
      probe();
      return PROBE.st === "no" ? "" : u;
    }
    return u;
  };
  var srv = () => {
    const u = url();
    if (!u) return "";
    api();
    return PROBE.u === u ? PROBE.st : "wait";
  };
  var blank = () => ({ day: today(), seq: 0, list: [], asks: [], hist: [], cred: [] });
  var load = () => {
    let d;
    try {
      d = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (e) {
      d = null;
    }
    if (!d || typeof d !== "object" || !Array.isArray(d.list)) d = blank();
    d.asks = Array.isArray(d.asks) ? d.asks : [];
    d.hist = Array.isArray(d.hist) ? d.hist : [];
    d.cred = Array.isArray(d.cred) ? d.cred : [];
    if (d.day !== today()) {
      d.list.filter((x) => x.me && ["done", "skip", "left"].includes(x.status)).forEach((x) => d.hist.push(x));
      d.list.filter((x) => ["wait", "call"].includes(x.status)).forEach((x) => toAsk(d, x));
      d.list = [];
      d.day = today();
      d.seeded = false;
      d.hist = d.hist.slice(-50);
      d.fresh = 1;
    }
    return d;
  };
  var save = (d) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) {
    }
  };
  var nid = (d, p) => p + (++d.seq).toString(36) + Date.now().toString(36).slice(-3);
  var cur = (a) => a.more && a.more.length ? a.more[a.more.length - 1] : a;
  var toAsk = (d, x) => {
    if (A.mq.noQ(x.text) && !(x.files || []).length) return;
    d.asks.push({
      id: "h" + x.id,
      me: x.me,
      name: x.name,
      skill: x.skill,
      text: x.text,
      files: x.files || [],
      ctx: x.ctx || null,
      at: Date.now(),
      from: "queue",
      status: "new"
    });
  };
  var slots = () => (cfg().slots || []).filter((s) => s && s.on !== false && s.from && s.to);
  var roomsAll = () => (cfg().rooms || []).filter((r) => r && r.on !== false);
  var rooms = () => {
    const A0 = roomsAll(), R = api() && Array.isArray(RS.ready) ? RS.ready : null;
    if (!R) return A0;
    return A0.filter((r) => R.includes(r.id));
  };
  var roomsOff = () => {
    const on = rooms().map((r) => r.id);
    return roomsAll().filter((r) => !on.includes(r.id));
  };
  var zr = (r) => RS.rooms && r && RS.rooms[r.id] || {};
  var roomName = (r) => r ? String(r.name || "").trim() || zr(r).topic || "Phòng" : "";
  var mentorOf = (r) => ({ name: (r && liveBy(r.id) || {}).by || roomName(r) });
  var roomLabel = roomName;
  var dayOn = (t) => {
    const D = cfg().days;
    return !Array.isArray(D) || !D.length || D.map(Number).includes(vd(t).getUTCDay());
  };
  var forced = () => {
    if (!isDemo() || api()) return "";
    try {
      return localStorage.getItem(FORCE) || "";
    } catch (e) {
      return "";
    }
  };
  var own = (r) => Array.isArray(r.slots) ? r.slots.filter((x) => x && x.on !== false && x.from && x.to) : [];
  var LIVE_MS = 3 * MIN;
  var lsGet = (k) => {
    try {
      return localStorage.getItem(k) || "";
    } catch (e) {
      return "";
    }
  };
  var PORTAL = window.ITTS_PORTAL === "mentor";
  var BYK = PORTAL ? "itts-mp-by" : "itts-mq-by";
  var CIDK = PORTAL ? "itts-mp-cid" : "itts-mq-cid";
  var cid = () => {
    let v = lsGet(CIDK);
    if (!v) {
      v = "m" + Math.random().toString(36).slice(2, 10);
      try {
        localStorage.setItem(CIDK, v);
      } catch (e) {
      }
    }
    return v;
  };
  var myName = () => lsGet(BYK) || "Mentor";
  var localLive = (t = Date.now()) => {
    const L = load().live || {}, o = {};
    Object.keys(L).forEach((id) => {
      const v = L[id];
      if (v && typeof v === "object" && t - v.at < LIVE_MS) o[id] = v;
    });
    return o;
  };
  var liveIds = () => api() ? Array.isArray(RS.live) ? RS.live : [] : Object.keys(localLive());
  var liveOn = (id) => liveIds().includes(id);
  var liveNow = () => rooms().filter((r) => liveOn(r.id)).map((r) => r.id);
  var liveBy = (id) => {
    if (!liveOn(id)) return null;
    const v = api() ? (RS.liveBy || {})[id] || {} : localLive()[id] || {};
    return { by: teamName(id, v.by), mine: !!v.cid && v.cid === cid(), pause: +v.pause || 0, fix: !!v.fix };
  };
  function teamName(id, by) {
    by = String(by || "").trim();
    if (by && !/^mentor$/i.test(by)) return by;
    const T = ((A.MENTOR_ROOM || {}).team || []).filter((m) => m && m.name && (m.rooms || []).map(String).includes(String(id)));
    return T.length === 1 ? T[0].name : by || "Mentor";
  }
  var VAO = { dang: () => false };
  var ZX = "";
  var HERE = "";
  var ZK = { room: "", ids: [], tr: 0 };
  var turnLeft = (e) => {
    if (!e) return 0;
    const T = turnMs();
    if (e.used != null && api()) return T - (+e.used || 0) - (e.run ? Math.max(0, Date.now() - (e._tk || e._rx || Date.now())) : 0);
    return e.inAt ? e.inAt + T - Date.now() : T;
  };
  var paused = (e) => !!(e && e.status === "in" && api() && e.used != null && !e.run);
  var HB = "";
  var setLive = (room, on) => {
    if (api()) {
      if (!on && HB === room)
        HB = "";
    }
    if (api())
      return send("live", { room, on: on ? "1" : "", cid: cid(), by: myName() }).then((res) => {
        const ok = !!(res && res.ok), r = res && res.room || room;
        if (ok) HB = on ? r : HB === r ? "" : HB;
        return ok ? { ok, room: r } : { ok, error: res && res.error || "" };
      });
    const d = load();
    d.live = d.live || {};
    if (room === "auto") {
      const L0 = d.live, fr = rooms().map((r) => r.id).find((id) => {
        const v0 = L0[id];
        return !(v0 && typeof v0 === "object" && Date.now() - v0.at < LIVE_MS && v0.cid !== cid());
      });
      if (!fr) return Promise.resolve({ ok: false, error: "Các phòng đều đã có Mentor trực. Bạn thử lại sau nhé." });
      room = fr;
    }
    const v = d.live[room];
    if (on && v && typeof v === "object" && Date.now() - v.at < LIVE_MS && v.cid !== cid())
      return Promise.resolve({ ok: false, error: "Phòng này đang có " + (v.by || "Mentor khác") + " trực. Bạn chọn phòng còn lại nhé." });
    if (on) d.live[room] = { at: Date.now(), by: myName(), cid: cid(), pause: v && v.cid === cid() ? +v.pause || 0 : 0 };
    else delete d.live[room];
    HB = on ? room : HB === room ? "" : HB;
    save(d);
    subs.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
    return Promise.resolve({ ok: true, room });
  };
  var liveBeat = () => {
    if (!HB || api()) return;
    const d = load();
    d.live = d.live || {};
    const v0 = d.live[HB];
    d.live[HB] = { at: Date.now(), by: myName(), cid: cid(), pause: v0 && v0.cid === cid() ? +v0.pause || 0 : 0 };
    save(d);
  };
  var setPause = (room, on) => {
    if (api()) return send("pause", { room, on: on ? "1" : "", cid: cid() }).then((res) => ({ ok: !!(res && res.ok), error: res && res.error || "" }));
    const d = load(), v = (d.live || {})[room];
    if (!v) return Promise.resolve({ ok: false, error: "Phòng này không do máy bạn trực." });
    v.pause = on ? Date.now() : 0;
    if (!on) callNext(d, room);
    save(d);
    subs.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
    return Promise.resolve({ ok: true });
  };
  var wins = (day) => slots().map((x) => ({
    slot: x,
    start: at(day, x.from),
    end: at(day, x.to),
    rooms: rooms().filter((r) => !own(r).length).map((r) => r.id)
  })).concat(
    ...rooms().map(
      (r) => own(r).map((x) => ({ slot: Object.assign({ name: r.name }, x), start: at(day, x.from), end: at(day, x.to), rooms: [r.id], special: true }))
    )
  ).filter((w) => w.rooms.length && w.end > w.start);
  var hoursNow = (t = Date.now()) => {
    const day = vday(t);
    const W = dayOn(t) ? wins(day).filter((w) => t >= w.start && t < w.end) : [];
    return W.length ? { slot: W[0].slot, end: Math.max(...W.map((w) => w.end)) } : null;
  };
  var roomOpen = (r) => {
    if (!r || cfg().on === false) return false;
    const f = forced();
    if (f === "closed") return false;
    if (f === "open") return true;
    return liveOn(r.id);
  };
  var nowSlot = (t = Date.now()) => {
    if (cfg().on === false) return null;
    const f = forced();
    if (f === "closed") return null;
    const day = vday(t), Hh = hoursNow(t);
    if (f === "open") {
      const s0 = Hh && Hh.slot || slots()[0] || { name: "Ca trực", from: "00:00", to: "23:59" };
      return { slot: s0, start: t - 30 * MIN, end: Math.max(t + 2 * 60 * MIN, at(day, "23:59")), forced: true, rooms: rooms().map((r) => r.id), inHours: !!Hh };
    }
    const LV = liveNow();
    return LV.length ? { slot: Hh ? Hh.slot : { name: "" }, start: t, end: Hh ? Hh.end : t + 60 * MIN, rooms: LV, inHours: !!Hh } : null;
  };
  var nextSlot = (t = Date.now()) => {
    for (let i = 0; i < 8; i++) {
      const day = vday(t + i * 864e5);
      if (!dayOn(at(day, "12:00"))) continue;
      const s = wins(day).sort((a, b) => a.start - b.start).find((x) => x.start > t);
      if (s) return s;
    }
    return null;
  };
  var caHen = (at2) => {
    const H = hoursNow(at2);
    return H && H.end - at2 >= 30 * MIN ? H : null;
  };
  var askTxt = (at2 = Date.now()) => {
    const H = cfg().on !== false && forced() !== "closed" && caHen(at2);
    return H && H.end > Date.now() ? tx("nextNow", { time: hm(H.end) }) : nextTxt();
  };
  var askLate = (a) => {
    if (!a || a.status !== "new") return false;
    const at2 = +(((a.more || []).slice(-1)[0] || {}).at || a.at) || 0, S = at2 && (caHen(at2) || nextSlot(at2));
    return !!(S && +S.end && Date.now() > +S.end + 18e5);
  };
  var nextTxt = () => {
    const N = nextSlot();
    return N ? tx("nextAt", { time: hm(N.start), day: dayTxt(N.start) }) : tx("nextNone");
  };
  var todaySlots = () => slots().map((s) => s.from + "–" + s.to).concat(
    rooms().filter((r) => own(r).length).map(
      (r) => (r.name || "Phòng") + " " + own(r).map((x) => x.from + "–" + x.to).join(", ")
    )
  );
  var right = () => {
    if (!A.mentor) return { ok: false };
    const M = A.mentor(), app = !A.appActive || A.appActive(), thang = !!(M.unl && M.uLeft > 0), unl = thang && app, cho = !app && (thang || M.left > 0);
    return {
      ok: unl || app && M.left > 0,
      text: unl || app && M.paidLeft > 0,
      gift: !thang && M.paidLeft <= 0 && M.gLeft > 0,
      cho,
      thang,
      unl,
      left: cho && thang ? M.uLeft : M.left,
      pend: M.pend,
      M
    };
  };
  var CONSENT = "itts-mq-consent";
  var CONSENT_V = 2;
  var consentGet = () => {
    if (A.auth && A.auth.trial) return { at: Date.now(), v: CONSENT_V };
    try {
      const v = JSON.parse(localStorage.getItem(CONSENT) || "null");
      return v && (v.v || 1) >= CONSENT_V ? v : null;
    } catch (e) {
      return null;
    }
  };
  var consent = () => !!consentGet();
  var consentSet = (v) => {
    try {
      if (v) localStorage.setItem(CONSENT, JSON.stringify({ at: Date.now(), v: CONSENT_V }));
      else localStorage.removeItem(CONSENT);
    } catch (e) {
    }
  };
  var meName = () => {
    const p = A.store && A.store.get().profile || {};
    return p.fullName || p.name || "Bạn";
  };
  var turnMs = () => Math.max(1, +cfg().turnMins || 5) * MIN;
  var fits = (e, r) => !e.want || e.want === r.id || !roomOpen(rooms().find((x) => x.id === e.want));
  var estimate = (d, id, want) => {
    const R0 = rooms(), op = R0.filter((r) => roomOpen(r)), R = op.length ? op : R0;
    if (!R.length) return null;
    const now = Date.now(), T = turnMs();
    const free = R.map((r) => {
      const x = d.list.find((e) => e.room === r.id && ["in", "call"].includes(e.status));
      return !x ? now : x.status === "in" ? Math.max(now, now + turnLeft(x)) : now + T;
    });
    const wait = d.list.filter((e) => e.status === "wait").sort((a, b) => a.at - b.at);
    const pick = (e) => {
      let k = -1;
      R.forEach((r, i) => {
        if (fits(e, r) && (k < 0 || free[i] < free[k])) k = i;
      });
      return k < 0 ? 0 : k;
    };
    const done = [];
    const out = (k) => {
      const n = done.filter((x) => fits(x, R[k])).length;
      return { start: free[k], mins: Math.max(0, Math.ceil((free[k] - now) / MIN)), pos: n + 1, ahead: n, room: R[k].id };
    };
    for (const e of wait) {
      const k = pick(e);
      if (e.id === id) return out(k);
      done.push(e);
      free[k] += T;
    }
    return out(pick({ want: want || "" }));
  };
  var shut = (e) => !!(e && e.status === "wait" && e.want && !roomOpen(rooms().find((x) => x.id === e.want)));
  var hoursEnd = (t = Date.now()) => {
    const H = hoursNow(t);
    return H ? H.end : 0;
  };
  var cutAt = (t = Date.now()) => {
    const end = hoursEnd(t);
    return end ? end - Math.max(0, cfg().lastMins == null ? +cfg().turnMins || 5 : +cfg().lastMins) * MIN : 0;
  };
  var late = (want) => {
    if (forced() === "open") return null;
    if (api()) {
      const L = RS.lj;
      return L && L.ok === false ? { next: nextTxt() } : null;
    }
    const cut = cutAt();
    if (!cut) return null;
    const E = estimate(load(), null, want);
    return E && E.start > cut ? { next: nextTxt() } : null;
  };
  var lateMine = (d, e) => {
    const cut = cutAt();
    if (!cut || !e || e.status !== "wait" || forced() === "open") return false;
    const E = estimate(d, e.id);
    return !!(E && E.start > cut);
  };
  var roomStats = (d) => rooms().map((r) => {
    const E = estimate(d, null, r.id);
    return { r, open: roomOpen(r), wait: d.list.filter((e) => e.status === "wait" && e.want === r.id).length, mins: E ? E.mins : 0 };
  });
  var breakMs = () => Math.max(5, Math.min(600, +cfg().breakSecs || 30)) * 1e3;
  var callNext = (d, roomId) => {
    const r = rooms().find((x) => x.id === roomId);
    if (!r || !roomOpen(r)) return null;
    const lv = api() ? null : (d.live || {})[roomId];
    if (lv && +lv.pause) {
      if (Date.now() - lv.pause < breakMs()) return null;
      lv.pause = 0;
    }
    if (d.list.some((e2) => e2.room === roomId && ["in", "call"].includes(e2.status))) return null;
    const e = d.list.filter((x) => x.status === "wait" && fits(x, r)).sort((a, b) => a.at - b.at)[0];
    if (!e) return null;
    e.status = "call";
    e.room = roomId;
    e.calls = (e.calls || 0) + 1;
    e.callAt = Date.now();
    return e;
  };
  var finish = (d, e, why) => {
    e.status = "done";
    e.endAt = Date.now();
    e.endWhy = why || "";
  };
  var tick = (d, auto) => {
    const now = Date.now(), C = cfg(), T = turnMs(), callMs = Math.max(10, +C.callSecs || 30) * 1e3, maxCalls = Math.max(1, +C.maxCalls || 2);
    let ch = false;
    d.list.forEach((e) => {
      if (e.status === "call" && now - e.callAt >= callMs) {
        ch = true;
        if (e.calls >= maxCalls) {
          e.status = "skip";
          e.endAt = now;
          e.endWhy = "nocall";
        } else {
          e.calls += 1;
          e.callAt = now;
          e.ackAt = 0;
        }
      }
      if (e.status === "call" && e.fake && now - e.callAt > 4e3) {
        e.status = "in";
        e.inAt = now;
        ch = true;
      }
      if (e.status === "in" && now - e.inAt >= T) {
        finish(d, e, "time");
        ch = true;
      }
    });
    if (!nowSlot(now)) {
      d.list.filter((e) => e.status === "wait" || e.status === "call").forEach((e) => {
        e.status = "left";
        e.endAt = now;
        e.endWhy = "closed";
        toAsk(d, e);
        ch = true;
      });
    } else if (auto || C.autoNext)
      rooms().forEach((r) => {
        if (callNext(d, r.id)) ch = true;
      });
    return ch;
  };
  var FAKE = [
    ["Trần Bảo Ngọc", "Viết", "Task 1 thư phàn nàn: mở thư thế nào cho đúng giọng trang trọng?"],
    ["Lê Quốc Huy", "Nghe", "Part 3 em hay sai câu suy luận ý người nói, có mẹo nghe không ạ?"],
    ["Phạm Thu Hà", "Nói", "Part 2 em hết ý sau 1 phút, nhờ thầy cô gợi ý cách kéo dài."],
    ["Võ Minh Khang", "Ngữ pháp, từ vựng", "Câu điều kiện loại 2 và 3 khác nhau thế nào khi viết thư?"],
    ["Đỗ Gia Linh", "Đọc", "Bài đọc 4 em làm không kịp giờ, nên đọc câu hỏi trước hay đọc bài trước?"]
  ];
  var seedThu = (d) => {
    const thu = d;
    if (!(A.auth && A.auth.trial) || thu.thu) return false;
    thu.thu = 1;
    const ai = A.auth.tryAi || "", L = ai === "moi" ? [] : ai === "aptis" ? ["A"] : ai === "ca-hai" ? ["A", "V"] : ["V"];
    L.forEach(
      (k, i) => d.asks.push({
        id: nid(d, "a"),
        demo: true,
        me: true,
        name: meName(),
        skill: k === "V" ? "Viết" : "Nói",
        text: A.uiTx("thuHoi" + k),
        files: [],
        at: Date.now() - (51 + i * 24) * 60 * MIN,
        from: "text",
        status: "ans",
        seen: true,
        answer: A.uiTx("thuTra" + k),
        ansBy: "Mentor",
        ansAt: Date.now() - (47 + i * 24) * 60 * MIN
      })
    );
    return L.length > 0;
  };
  var seed = (d) => {
    if (d.seeded || !isDemo() || api() || !nowSlot()) return false;
    d.seeded = true;
    const now = Date.now(), R = rooms();
    FAKE.forEach((f, i) => {
      const e = {
        id: nid(d, "q"),
        fake: true,
        name: f[0],
        skill: f[1],
        text: f[2],
        files: i === 0 ? [{ name: "task1-bai-viet.jpg", size: 182e3 }] : [],
        kind: "live",
        status: "wait",
        want: i === 3 && R[0] ? R[0].id : "",
        at: now - (40 - i * 6) * MIN,
        calls: 0
      };
      if (i < R.length) {
        e.status = "in";
        e.room = R[i].id;
        e.calls = 1;
        e.callAt = now - Math.max(1, Math.round((+cfg().turnMins || 5) * (0.3 + 0.25 * i))) * MIN;
        e.inAt = e.callAt + 2e4;
      }
      e.prof = {
        course: ["VSTEP B1", "VSTEP B2", "VSTEP B1", "Pre-VSTEP", "VSTEP B2"][i],
        prog: [46, 72, 18, 55, 63][i],
        last: ["Bài 9: Letters of complaint", "Bài 14: Listening Part 3", "Bài 4: Speaking Part 2", "Bài 11: Conditionals", "Bài 16: Reading speed"][i],
        tests: i === 3 ? [] : [
          ["Reading mini test 2 (có bấm giờ)", "reading", 1],
          ["Listening mini test 2 (có bấm giờ)", "listening", 2],
          ["Thi thử · Đề thi thử số 1 (Nghe + Đọc)", "mock", 4]
        ].slice(0, i === 2 ? 1 : 3).map((x, j) => ({
          n: x[0],
          k: x[1],
          s: [[7.5, 6.5, 6], [8.5, 8, 7], [5, 5.5, 4.5], [], [7, 6.5, 6]][i][j],
          d: new Date(now - +x[2] * 1440 * MIN).toISOString().slice(0, 10)
        })),
        odds: ["B1 68%", "B2 54%", "B1 41%", "A2 80%", "B2 61%"][i],
        weak: [["Viết thư 58%"], ["Suy luận ý người nói 52%"], ["Nói Part 2 60%"], [], ["Tìm ý chính 64%"]][i],
        streak: [12, 5, 2, 30, 8][i]
      };
      d.list.push(e);
      if (i < 2)
        d.hist.push({
          id: nid(d, "q"),
          fake: true,
          name: f[0],
          skill: f[1],
          text: i ? "Part 3 em nghe không kịp, nên ghi chú thế nào ạ?" : "Thư phàn nàn nên mở bài thế nào?",
          files: [],
          kind: "live",
          status: "done",
          room: R[0] ? R[0].id : "p1",
          at: now - 3 * 1440 * MIN,
          inAt: now - 3 * 1440 * MIN,
          endAt: now - 3 * 1440 * MIN + 5 * MIN,
          rate: i ? 3 : 4,
          tags: i ? ["Cần luyện thêm"] : ["Tiến bộ"],
          note: i ? "Ghi chú chưa có hệ thống, đã gợi ý ghi từ khóa theo cột." : "Đã nắm cấu trúc thư, còn sai giọng trang trọng ở câu kết.",
          tip: i ? "Luyện 2 bài Part 3 mỗi ngày, ghi từ khóa." : "Ôn mẫu câu kết thư trang trọng.",
          docs: [],
          noteBy: "Mentor mẫu"
        });
    });
    if (!(A.auth && A.auth.trial) && !d.asks.some((a) => a.demo)) {
      d.asks.push({
        id: nid(d, "a"),
        demo: true,
        name: "Nguyễn Hoài An",
        skill: "Viết",
        text: 'Viết thư xin lỗi thì nên dùng "I apologise for" hay "I am sorry for" ạ?',
        files: [],
        at: now - 20 * 60 * MIN,
        from: "text",
        status: "new"
      });
      const S2 = A.sessionsOf && A.MAIN_COURSE ? (A.sessionsOf(A.MAIN_COURSE) || [])[1] : null;
      if (S2 && S2.parts && S2.parts[1])
        d.asks.push({
          id: nid(d, "a"),
          demo: true,
          me: true,
          name: meName(),
          skill: "Ngữ pháp, từ vựng",
          text: "Vì sao đáp án này đúng mà phương án kia sai ạ?",
          files: [],
          ctx: { where: `Bài ${S2.no} · Phần 2 (${S2.parts[1].name}) · Hoạt động 3` },
          at: now - 26 * 60 * MIN,
          from: "lesson",
          status: "ans",
          seen: true,
          answer: "Câu này hỏi thói quen ở hiện tại nên dùng hiện tại đơn. Phương án kia là hiện tại tiếp diễn, chỉ dùng cho việc đang diễn ra lúc nói. Em để ý các từ chỉ tần suất như usually, often nhé.",
          ansBy: "Mentor",
          ansAt: now - 22 * 60 * MIN
        });
    }
    return true;
  };
  var mine = (d) => d.list.filter((e) => e.me && ["wait", "call", "in"].includes(e.status)).sort((a, b) => b.at - a.at)[0] || null;
  var lastMine = (d) => d.list.filter((e) => e.me).sort((a, b) => b.at - a.at)[0] || null;
  var read = (auto) => {
    if (api()) {
      const d2 = RS.state || (RS.state = rload());
      optTick(d2);
      return d2;
    }
    const d = load();
    const a = [seedThu(d), seed(d)].some(Boolean), b = tick(d, auto == null ? isDemo() : auto);
    if (a || b || d.fresh) {
      delete d.fresh;
      save(d);
    }
    return d;
  };
  var OPT = {};
  var PINC = {};
  var optTick = (d) => {
    const now = Date.now(), C = cfg(), callMs = Math.max(10, +C.callSecs || 30) * 1e3, maxCalls = Math.max(1, +C.maxCalls || 2);
    (d.list || []).forEach((e) => {
      while (e.status === "call" && e.callAt && now - e.callAt >= callMs) {
        const k = e.id + ":" + (e.calls || 1);
        if ((e.calls || 1) >= maxCalls) {
          e.status = "skip";
          e.endAt = e.callAt + callMs;
          e.endWhy = "nocall";
        } else {
          e.calls = (e.calls || 1) + 1;
          e.callAt += callMs;
          e.ackAt = 0;
          if (PINC[e.id + ":" + e.calls] == null) PINC[e.id + ":" + e.calls] = e.callAt;
        }
        e._opt = 1;
        if (!OPT[k]) {
          OPT[k] = 1;
          RS.want = true;
          setTimeout(() => poll(true), 0);
        }
      }
    });
  };
  var mut = (fn) => {
    const d = read();
    const r = fn(d);
    if (!api()) save(d);
    return r;
  };
  var ADM = !!window.ITTS_ADMIN;
  var UID = "itts-mq-uid";
  var RKEY = "itts-mq-remote";
  var AKEY = PORTAL ? "itts-mp-key" : "itts-mq-key";
  var ls = (k, v) => {
    try {
      if (v === void 0) return localStorage.getItem(k) || "";
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
    } catch (e) {
    }
    return "";
  };
  var uid = () => {
    let u = ls(UID);
    if (u.length < 16) {
      const b = new Uint8Array(16);
      (window.crypto || {}).getRandomValues ? crypto.getRandomValues(b) : b.forEach((x, i) => {
        b[i] = Math.random() * 256;
      });
      u = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
      ls(UID, u);
    }
    return u;
  };
  var rload = () => {
    let v = null;
    if (!ADM)
      try {
        v = JSON.parse(ls(RKEY) || "null");
      } catch (e) {
        v = null;
      }
    const d = blank();
    if (v && v.api === api() && Array.isArray(v.list)) {
      Object.assign(d, v);
      RS.rooms = v.rooms || {};
      if (Array.isArray(v.ready)) RS.ready = v.ready;
    }
    return d;
  };
  var adapt = (st) => ({
    day: st.day || today(),
    seq: 0,
    list: st.list || [],
    asks: st.asks || [],
    hist: st.hist || [],
    cred: st.cred || []
  });
  var subs = [];
  var apply = (res) => {
    {
      const rx = Date.now(), rtt = res._t0 ? rx - res._t0 : 1e9;
      if (res.now && res._t0 && (RS.rtt == null || rtt <= RS.rtt * 1.2 + 80 || rx - (RS.rttAt || 0) > 6e5)) {
        RS.rtt = RS.rtt == null ? rtt : Math.min(rtt, RS.rtt * 1.2 + 80);
        RS.rttAt = rx;
        RS.skew = res.now - (res._t0 + rx) / 2;
      }
      const sk = RS.skew || 0;
      ((res.state || {}).list || []).forEach((e) => {
        e._rx = rx;
        if (e.tick) e._tk = e.tick - sk;
        if (e.ackAt) e.ackAt -= sk;
        if (e.sGone) e.sGone -= sk;
        if (e.callAt) {
          e.callAt -= sk;
          if (e.status === "call") {
            const k = e.id + ":" + (e.calls || 1), p = PINC[k];
            if (p != null && (Math.abs(e.callAt - p) < 5e3 || !ADM && e.callAt > p && !VAO.dang(e))) e.callAt = p;
            else PINC[k] = e.callAt;
          }
        }
      });
    }
    RS.state = adapt(res.state || {});
    if (res.rooms) RS.rooms = res.rooms;
    if ("zoomReady" in res) RS.zoom = res.zoomReady;
    if (Array.isArray(res.ready)) RS.ready = res.ready;
    RS.open = res.open;
    if ("ban" in res) RS.ban = res.ban;
    RS.at = Date.now();
    RS.at0 = RS.at0 || RS.at;
    RS.net = true;
    if (!ADM) ls(RKEY, JSON.stringify(Object.assign({ api: api(), rooms: RS.rooms, ready: RS.ready }, RS.state)));
    entCheck();
    subs.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
  };
  var LOI_GOI = { goi: "srvGoi", thu: "srvThu", tk: "srvTk" };
  var send = (act, p) => {
    const u = act === "ping" ? url() : api();
    if (!u) return Promise.resolve(null);
    const body = new URLSearchParams(
      Object.assign(
        { action: "mentor_" + act },
        ADM ? Object.assign(
          { key: ls(AKEY) },
          PORTAL ? { cong: "1" } : {},
          HB ? Object.assign({ live: HB, cid: cid(), by: myName() }, ZX === HB ? { zx: "1" } : {}) : {},
          HB && ZK.room === HB ? Object.assign({ zk: ZK.room, zin: ZK.ids.join(",") }, ZK.tr ? { zr: "1" } : {}) : {}
        ) : Object.assign(
          { uid: uid(), name: consent() ? meName() : "" },
          consent() && (act === "join" || act === "ask") ? { cAt: consentGet().at, cv: consentGet().v || 1 } : {},
          HERE ? { here: HERE } : {},
          /^(join|ask|followup|ticket|enter)$/.test(act) && A.tk && A.tk.kem ? A.tk.kem() : {}
        )
      )
    );
    Object.keys(p || {}).forEach((k) => {
      const v = p[k];
      if (v != null) body.set(k, typeof v === "object" ? JSON.stringify(v) : String(v));
    });
    const seq = ++SEQ.n, rd = /^(state|admin|ping|ticket|host|me|team|hold|myhist|mynote|zoomget)$/.test(act);
    if (!rd) SEQ.mut = seq;
    RS.busy = (RS.busy || 0) + 1;
    const ac2 = window.AbortController ? new AbortController() : null, acT = ac2 ? setTimeout(() => ac2.abort(), 2e4) : 0;
    const t0 = Date.now();
    const pr = fetch(u, { method: "POST", body, signal: ac2 ? ac2.signal : void 0 }).then((r) => r.json()).then((res) => {
      if (res && typeof res === "object") Object.defineProperty(res, "_t0", { value: t0, enumerable: false });
      if (res && res.error === "quyen") res.error = "Việc này ngoài phần việc của bạn. Cần thì bạn nhờ Admin.";
      if (res && res.state && seq < SEQ.mut) {
        RS.busy = Math.max(0, (RS.busy || 0) - 1);
        RS.lastPoll = Date.now();
        RS.want = true;
        return res;
      }
      RS.busy--;
      RS.lastPoll = Date.now();
      if (res && "zoom" in res && !res.state) RS.zoom = !!res.zoom;
      if (res && Array.isArray(res.ready)) RS.ready = res.ready;
      if (res && Array.isArray(res.live)) RS.live = res.live;
      if (res && res.liveBy) RS.liveBy = res.liveBy;
      if (res && res.lj) {
        const was = RS.lj;
        RS.lj = res.lj;
        if (was && was.ok === false && res.lj.ok && res.lj.was && !ADM) {
          const t = tx("lateOk");
          if (A.toast) A.toast(t, { type: "ok", long: true, key: "mq-late" });
          clip(CHIME);
        }
      }
      if (act === "ping" && res && res.ok && "zoom" in res && "key" in res && PROBE.st !== "ok") {
        Object.assign(PROBE, { u, st: "ok", at: Date.now(), run: 0 });
        Object.assign(RS, { zoom: !!res.zoom, net: true });
        subs.forEach((f) => {
          try {
            f();
          } catch (e) {
          }
        });
      } else if (act === "ping" && PROBE.st !== "ok") Object.assign(PROBE, { u, st: res && res.ok ? "no" : "off", at: Date.now() });
      else if (res && res.state && PROBE.st !== "ok")
        Object.assign(PROBE, { u, st: "ok", at: Date.now() });
      if (act === "ping" && res && res.ok)
        RS.tok = typeof res.tok === "string" ? res.tok : "";
      if (res && res.state) apply(res);
      if (res && res.ok === false && res.error === "key" && PORTAL && A.mq.onLocked) {
        HB = "";
        try {
          A.mq.onLocked();
        } catch (er) {
        }
        return res;
      }
      if (res && res.ok === false) {
        RS.err = res.error;
        if (!ADM && LOI_GOI[res.error] && A.toast) A.toast(tx(LOI_GOI[res.error]), { type: "warn", long: true, key: "mq-goi" });
        else if (/\s/.test(res.error || "") && A.toast && !/^(zoom|roomset)/.test(act)) A.toast(res.error, { type: "err", long: true });
        else if (res.error === "late" && A.toast) A.toast(tx("lateNo", { next: nextTxt() }), { type: "warn", long: true, key: "mq-late" });
      } else RS.err = "";
      return res;
    }).catch(() => {
      RS.busy--;
      RS.err = "";
      RS.net = false;
      RS.lastPoll = Date.now();
      return null;
    }).finally(() => clearTimeout(acT));
    return rd || /^(enter|seen|turnnote)$/.test(act) ? pr : A.busyBtn ? A.busyBtn(pr) : pr;
  };
  var hot = (d, e) => {
    if (!ADM) return !!e && (e.status === "call" || e.status === "in" || e.status === "wait" && !d.list.some((x) => x.status === "wait" && x.at < e.at));
    if (!HB) return false;
    const busy = d.list.some((x) => x.room === HB && (x.status === "call" || x.status === "in"));
    return busy || d.list.some((x) => x.status === "wait" && (!x.room || x.room === HB));
  };
  var poll = (force) => {
    const nv = A.nvQt;
    if (nv && !nv.duoc("mentorq")) return;
    if (api() && PROBE.st !== "ok") return;
    if (force && RS.busy) {
      RS.want = true;
      return;
    }
    if (!api() || RS.busy) return;
    if (RS.want) {
      RS.want = false;
      force = true;
    }
    const d = read(), e = mine(d), page = ADM || /^#\/hoi-mentor/.test(A.loc.hash) || e;
    if (force || Date.now() - (RS.lastPoll || 0) >= (hot(d, e) ? 1500 : page ? 4e3 : 3e4)) {
      RS.lastPoll = Date.now();
      send(ADM ? "admin" : "state");
    }
  };
  var prof = () => {
    try {
      const st = A.store ? A.store.get() : {}, last = st.lastLesson && A.findSession ? A.findSession(st.lastLesson) : null;
      const cid2 = A.myCourse ? A.myCourse() : last && A.courseOfSession(last.id) || A.MAIN_COURSE, c = cid2 && A.findCourse ? A.findCourse(cid2) : null;
      const ownEx = [...new Set((A.COURSES || []).filter((x) => x && x.owned).map((x) => x.exam))];
      const tests = (st.tests || []).filter((t) => t.score10 != null).sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 3).map((t) => ({
        n: String(t.title || "").slice(0, 60),
        s: Math.round(t.score10 * 10) / 10,
        d: String(t.date || "").slice(0, 10),
        k: String(t.skill || "")
      }));
      const tf = A.targetField ? A.targetField(c ? c.exam : void 0) : null, xd = String((tf && tf.exam ? A.examDateOf(tf.exam) : (st.profile || {}).examDate) || ""), sp = c && A.speedOf ? A.speedOf(c) : "", muc = tf && tf.exam ? {
        ex: tf.exam,
        g: tf.set ? String(tf.val) : "",
        d: xd >= today() ? xd : "",
        sp: sp ? (((A.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [])[1] || "" : ""
      } : null;
      const od = A.passOdds ? A.passOdds() : null;
      const WT = A.weakTypes && A.QTYPES ? A.weakTypes() : [], weak = WT.filter((w) => w.ok && w.a < 0.7).slice(0, 3).map((w) => (A.QTYPES[w.t] || {}).name + " " + Math.round(w.a * 100) + "%");
      const wt = WT.map((w) => [w.t, w.r, w.n, w.ok ? 1 : 0]), hw = A.mhwList ? A.mhwList().slice(0, 3).map((h) => ({ t: h.t, n: h.n, due: h.due || "", b: h.b == null ? null : h.b, by: h.by || "", res: h.res || null })) : [];
      return {
        muc,
        course: c && A.courseName ? A.courseName(c) : "",
        prog: c && A.courseProgress ? A.courseProgress(c) : 0,
        last: last ? "Bài " + last.no + ": " + last.title : "",
        tests,
        odds: od && od.pct ? od.tg + " " + od.pct + "%" : "",
        ow: od && od.wait ? +od.wait : 0,
        vs: ownEx.includes("VSTEP") ? 1 : 0,
        weak,
        wt,
        hw,
        streak: A.store && A.store.streak ? +A.store.streak() || 0 : 0
      };
    } catch (e) {
      return null;
    }
  };
  var SURE = /^(ask|join|followup|askadd|askedit|withdraw|answer|turnnote|enter|end|edit)$/;
  var sure = (act, p) => {
    const q = Object.assign(
      /^(ask|join|followup|askadd|withdraw|answer)$/.test(act) ? { rid: Math.random().toString(36).slice(2, 12) + Date.now().toString(36) } : {},
      p || {}
    );
    const go = (n) => send(act, q).then((res) => (!res || res.error === "busy") && n < 3 ? new Promise((ok) => setTimeout(ok, n * 1500)).then(() => go(n + 1)) : res);
    return go(1);
  };
  var SENT = Promise.resolve(true);
  var both = (fn, act, p) => {
    const r = mut(fn);
    SENT = Promise.resolve(true);
    if (api()) {
      const v = typeof p === "function" ? p(r) : p;
      if (typeof p === "function" && !v) return r;
      SENT = (SURE.test(act) ? sure : send)(act, v).then(
        (res) => !!(res && res.ok && (!SURE.test(act) || res.state))
      );
    }
    return r;
  };
  var dangBu = false;
  var guiBu = () => {
    if (ADM || dangBu || !consent() || A.auth && (A.auth.guest || A.auth.trial)) return;
    const L = load().asks.filter((a) => a.me && !a.demo && !a.bu && a.status === "new" && Date.now() - (+a.at || 0) < 7 * 864e5);
    if (!L.length) return;
    dangBu = true;
    L.reduce(
      (p, a) => p.then(() => {
        A.mq.ask({
          skill: a.skill,
          text: a.text,
          files: a.files,
          ctx: a.ctx,
          trial: a.trial,
          from: a.from,
          rid: ("bu" + a.id + (+a.at || 0).toString(36)).toLowerCase().replace(/[^a-z0-9]/g, "")
        });
        return A.mq.sent().then((ok) => {
          if (!ok) return;
          const d = load(), x = d.asks.find((y) => y.id === a.id);
          if (x) {
            x.bu = Date.now();
            save(d);
          }
        });
      }),
      Promise.resolve()
    ).then(() => {
      dangBu = false;
    });
  };
  var ENT = null;
  var entAt = 0;
  var entCheck = () => {
    if (ADM || !ENT || ENT.ok) return;
    const e = (RS.state && RS.state.list || []).find((x) => x.id === ENT.id);
    if (e && e.status === "call" && A.mq.zoom && A.mq.zoom.on()) {
      if (Date.now() - entAt > 2500) entSend();
      return;
    }
    if (e && e.status === "in") {
      ENT.ok = 1;
      return;
    }
    if (e && e.status !== "skip" && e.status !== "left") return;
    entLost();
  };
  var entLost = () => {
    if (!ENT) return;
    if (ENT.session && A.store) {
      const st = A.store.get();
      if (st.mentor && st.mentor.day === today()) {
        st.mentor.used = Math.max(0, (st.mentor.used || 0) - 1);
        st.mentor.day = "";
        A.store.save();
      }
    }
    ENT = null;
  };
  var entSend = () => {
    const w = ENT;
    if (!w) return;
    entAt = Date.now();
    send("enter", { id: w.id, session: w.session ? "1" : "" }).then((res) => {
      if (res && res.ok) w.ok = 1;
      else if (res && LOI_GOI[res.error]) entLost();
    });
  };
  var bonus = (tu = 0) => ((api() ? read() : load()).cred || []).filter((c) => c.me && (!tu || +c.at > tu)).reduce((t, c) => t + (+c.n || 0), 0);
  A.mq = {
    turnLeft,
    paused,
    hereSet: (v) => {
      HERE = v || "";
    },
    zxSet: (r) => {
      if (ZX === (r || "")) return;
      ZX = r || "";
      if (ADM && api()) setTimeout(() => poll(true), 0);
    },
    fixing: (e) => {
      const L = rooms().filter((r) => roomOpen(r) && fits(e, r));
      return !!L.length && L.every((r) => (liveBy(r.id) || {}).fix);
    },
    zkSet: (room, ids, trust) => {
      const k0 = ZK.room + "|" + ZK.ids.join(",") + "|" + ZK.tr, n = { room: room || "", ids: ids || [], tr: trust ? 1 : 0 };
      ZK = n;
      if (ADM && api() && k0 !== n.room + "|" + n.ids.join(",") + "|" + n.tr) setTimeout(() => poll(true), 0);
    },
    say: (t) => say(t),
    KEY,
    FORCE,
    cfg,
    slots,
    rooms,
    roomOpen,
    liveOn,
    askTxt,
    liveNow,
    liveBy,
    myName,
    hoursNow,
    setLive,
    setPause,
    liveBeat,
    liveMs: () => LIVE_MS,
    hb: () => HB,
    hbSet: (r) => {
      HB = r || "";
    },
    own,
    mentorOf,
    roomName,
    roomLabel,
    roomStats,
    nowSlot,
    nextSlot,
    askLate,
    nextTxt,
    dayTxt,
    fits,
    shut,
    tx,
    todaySlots,
    right,
    estimate,
    late,
    lateMine,
    hm,
    when,
    vday,
    today,
    isDemo,
    forced,
    read,
    mut,
    mine,
    lastMine,
    turnMs,
    bonus,
    /* Đang tải: có máy chủ mà chưa biết máy chủ có trả lời không, hoặc chưa nhận bản hàng chờ đầu tiên. Lúc này không hiện phòng mẫu trong cài đặt */
    loading: () => {
      const s = srv();
      if (s === "wait") return true;
      if (s !== "ok" && s !== "off") return false;
      return !RS.at;
    },
    thuLai,
    coAt: () => +RS.at0 || 0,
    /* Đã nối rồi mà mất mạng quá 15 giây: số lượt chờ trên màn có thể đã cũ */
    stale: () => !!(api() && RS.at && RS.net === false && Date.now() - RS.at > 15e3),
    offline: () => srv() === "off" || !!api() && RS.net === false,
    roomsOff,
    roomsAll,
    api,
    url,
    srv,
    poll,
    send,
    uid,
    meName,
    consent,
    consentGet,
    consentSet,
    onSync: (f) => subs.push(f),
    net: () => RS,
    AKEY,
    BYK,
    PORTAL,
    setForce: (v) => {
      try {
        if (v) localStorage.setItem(FORCE, v);
        else localStorage.removeItem(FORCE);
      } catch (e) {
      }
    },
    /* Học viên xếp hàng (kind live) hoặc nhắn câu hỏi cho Mentor (kind text) */
    join: (q) => both(
      (d) => {
        if (mine(d)) return { err: tx("eQueued") };
        {
          const L = late(q.want);
          if (L) return { err: tx("lateNo", { next: L.next }) };
        }
        const max = +cfg().maxQueue || 0, n = d.list.filter((e2) => e2.status === "wait").length;
        if (max && n >= max) return { err: tx("eFull", { n: max }) };
        const e = {
          id: nid(d, "q"),
          me: true,
          name: meName(),
          skill: q.skill,
          text: q.text,
          files: q.files || [],
          ctx: q.ctx || null,
          prof: prof(),
          want: q.want || "",
          kind: "live",
          status: "wait",
          at: Date.now(),
          calls: 0
        };
        d.list.push(e);
        return { ok: e };
      },
      "join",
      (r) => r.ok ? { skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || "", prof: r.ok.prof || "", want: q.want || "" } : null
    ),
    sent: () => SENT,
    /* Đổi phòng khi đang chờ: một lần, xếp lại cuối hàng của phòng mới (want '' = phòng nào trống trước) */
    moveRoom: (id, want) => both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && shut(e)) e.want = want || "";
        else if (e && e.status === "wait" && !e.moved) {
          e.want = want || "";
          e.moved = true;
          e.at = Date.now();
        }
        return e;
      },
      "move",
      { id, want: want || "" }
    ),
    ask: (q) => both(
      (d) => {
        const a = {
          id: nid(d, "a"),
          me: true,
          name: meName(),
          skill: q.skill,
          text: q.text,
          files: q.files || [],
          ctx: q.ctx || null,
          trial: !!q.trial,
          at: Date.now(),
          from: q.from || "text",
          status: "new"
        };
        d.asks.push(a);
        return a;
      },
      "ask",
      {
        skill: q.skill,
        text: q.text,
        files: q.files || [],
        ctx: q.ctx || "",
        trial: q.trial ? "1" : "",
        from: q.from || "text",
        ...q.rid ? { rid: q.rid } : {}
      }
    ),
    /* Câu hỏi dùng thử miễn phí cho học viên chưa có gói Mentor (cfg().freeAsks, mặc định 1) */
    freeLeft: () => {
      const st = A.store ? A.store.get() : {};
      return Math.max(0, (cfg().freeAsks == null ? 1 : +cfg().freeAsks || 0) - (+st.mentorFree || 0));
    },
    useFree: () => {
      if (!A.store) return;
      const st = A.store.get();
      st.mentorFree = (+st.mentorFree || 0) + 1;
      A.store.save();
    },
    /* Rút lại câu hỏi thử (hoặc câu hỏi thêm dùng lượt thử) thì trả lại lượt thử */
    backFree: () => {
      if (!A.store) return;
      const st = A.store.get();
      st.mentorFree = Math.max(0, (+st.mentorFree || 0) - 1);
      A.store.save();
    },
    /* Ngữ cảnh câu hỏi gửi từ bài học (chỗ học, câu, đáp án học viên chọn): một dòng dùng chung cho app và admin */
    /* Phía mentor: học viên không ghi câu hỏi thì hiện nhãn trung tính (MQ_TEXT noQ), không hiện câu mặc định như thể học viên tự viết */
    /* Học viên không ghi câu hỏi: máy lưu câu mặc định noText (câu cũ trước khi admin đổi chữ vẫn nhận ra) */
    noQ: (t) => {
      const v = String(t || "").trim();
      return !v || v === tx("noText") || v === TX0.noText || v === "Em hỏi trực tiếp khi vào phòng.";
    },
    qHTML: (t, n) => {
      const v = String(t || "").trim();
      if (A.mq.noQ(v)) return `<span class="qtr-mute mq-noq">${A.esc(tx("noQ"))}</span>`;
      return A.esc(n ? v.slice(0, n) : v);
    },
    /* Phía Mentor ('qtr'): thêm các phương án, đáp án đúng và nút mở đúng câu trong app */
    ctxMore: (c) => {
      const L = Array.isArray(c.opts) ? c.opts.filter((o) => String(o || "").trim()) : [], k = String(c.right || c.key || ""), h = /^#\/[^"'<>\s]*$/.test(c.link || "") ? c.link : "", ab = (o, i) => /^[A-F]\.\s/.test(o) ? o : "ABCDEF"[i] + ". " + o;
      return (L.length ? `<span class="flex flex-col gap-0.5 mx-0 my-0.5">${L.map((o, i) => {
        const t = ab(String(o), i);
        return `<span>${t === k ? "<b>" + A.esc(t) + "</b>" : A.esc(t)}</span>`;
      }).join("")}</span>` : "") + (k && !c.right ? `<span>${A.esc(tx("ctxRight"))}: <b>${A.esc(k)}</b></span>` : "") + (h ? `<a class="self-start underline [text-underline-offset:3px] font-semibold text-redI px-0 py-1" href="${A.esc((window.ITTS_APP_URL || "index.html") + (window.ITTS_APP_URL ? "" : h))}" target="_blank" rel="noopener">${A.esc(tx("ctxOpen"))}</a>` : "");
    },
    ctxHTML: (c, cls) => c && (c.where || c.q) ? `<span class="mq-ctx${cls ? " " + cls : ""}"><b>${A.esc(String(c.where || "").replace(/(^|· )Buổi (?=\d)/g, "$1Bài "))}</b>${c.q ? `<span>“${A.esc(
      String(c.q).trim().replace(/^["“”'‘’]+|["“”'‘’]+$/g, "")
    )}”</span>` : ""}${c.mine ? `<span>${cls === "qtr" ? "Học viên chọn" : A.esc(tx("ctxMine"))}: <b>${A.esc(c.mine)}</b>${c.right ? ` · ${A.esc(tx("ctxRight"))}: <b>${A.esc(c.right)}</b>` : ""}</span>` : ""}${cls === "qtr" ? A.mq.ctxMore(c) : ""}</span>` : "",
    edit: (id, q) => both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e) Object.assign(e, { skill: q.skill, text: q.text, files: q.files || e.files });
        return e;
      },
      "edit",
      { id, skill: q.skill, text: q.text, files: q.files || [] }
    ),
    leave: (id) => both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && ["wait", "call"].includes(e.status)) {
          e.status = "left";
          e.endAt = Date.now();
          e.endWhy = "self";
        }
        return e;
      },
      "leave",
      { id }
    ),
    /* Mentor theo NGÀY: lượt vào phòng đầu tiên trong ngày (Zoom báo đã vào phòng, hoặc học viên mở app Zoom trên điện thoại)
       trừ 1 ngày; các lượt sau cùng ngày không trừ nữa. Mỗi lượt tối đa turnMins phút, hỏi tiếp thì xếp hàng lại. Hết ngày là hết lượt.
       Trung tâm cộng bù ở admin khi có sai sót (credit). st.mentor.day: ngày đã trừ ngày gần nhất. */
    /* Học viên đang ở phòng chờ Zoom: giữ lượt mời (máy chủ không tính là lỡ lượt) */
    /* Lý do bỏ lượt, cùng một chữ ở Hôm nay, lịch sử học viên, Học viên đã gặp (anh 17/12/2026: "bỏ lượt sau 2 lần gọi") */
    skipTx: (e) => e && e.endWhy === "nocall" ? tx("skipNoCall", { n: e.calls || +cfg().maxCalls || 2 }) : tx("skipMentor"),
    hold: (id) => api() ? send("hold", { id }) : Promise.resolve(),
    enter: (id) => {
      let used = false;
      const r = mut((d) => {
        const e = d.list.find((x) => x.id === id);
        if (!e || e.status !== "call") return null;
        e.status = "in";
        e.inAt = Date.now();
        const R = right();
        if (e.me && !R.thang && A.store) {
          const st = A.store.get();
          if (st.mentor && st.mentor.day !== today()) {
            st.mentor.used = (st.mentor.used || 0) + 1;
            st.mentor.day = today();
            e.usedSession = used = true;
            A.store.save();
          }
        }
        return e;
      });
      if (r && api()) {
        ENT = { id, session: used };
        entSend();
      }
      return r;
    },
    /* Vé vào phòng Zoom (chỉ cấp cho người đang được mời hoặc đang trong phòng): { sdkKey, signature, meetingNumber, password } (không có link mời) */
    /* Mentor (admin): vé vào phòng với vai chủ trì nếu máy chủ có app Server-to-Server OAuth */
    host: (room) => api() ? send("host", { room }) : Promise.resolve(null),
    /* Nối phòng Zoom cho một phòng (máy chủ lưu ROOM_<mã>): f = {num, pw, url} hoặc {clear: '1'} */
    roomSet: (room, f) => api() ? send("roomset", Object.assign({ room }, f)) : Promise.resolve(null),
    /* Cấu hình Zoom ở admin: xem tình trạng (không có khóa nào trong câu trả lời); đổi khóa, phòng một lượt; undo: về bộ trước */
    zoomGet: () => api() ? send("zoomget") : Promise.resolve(null),
    zoomSet: (f) => api() ? send("zoomset", f) : Promise.resolve(null),
    ready: () => Array.isArray(RS.ready) ? RS.ready.slice() : null,
    ticket: (id) => api() ? send("ticket", { id }).then((r) => r && r.zoom || null) : Promise.resolve(null),
    /* Trung tâm cộng bù ngày cho học viên khi có sai sót (lỗi Zoom, mentor vắng, trừ nhầm): ghi lý do, người cộng, giờ. entry: mã lượt liên quan */
    credit: (entry, n, why, by) => both(
      (d) => {
        const e = d.list.concat(d.hist).find((x) => x.id === entry) || {};
        const c = {
          id: nid(d, "c"),
          entry,
          me: !!e.me,
          name: e.name || "",
          n: Math.max(1, Math.min(10, +n || 1)),
          why: String(why || "").slice(0, 300),
          by: String(by || "").slice(0, 80),
          at: Date.now()
        };
        d.cred = d.cred || [];
        d.cred.push(c);
        return c;
      },
      "credit",
      { id: entry, n: n || 1, why: why || "", by: by || "" }
    ),
    end: (id, why) => both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && e.status === "in") finish(d, e, why);
        return e;
      },
      "end",
      { id }
    ),
    /* Mentor (trang quản trị) */
    /* Ghi chú riêng, đánh giá nhanh (1–5), nhãn, lời dặn và tài liệu gửi học viên cho một lượt: f = {note, rate, tags, tip, docs:[{t,u}]} */
    turnNote: (id, f) => both(
      (d) => {
        const e = d.list.concat(d.hist).find((x) => x.id === id);
        if (e) {
          Object.assign(e, f, { noteBy: myName(), noteAt: Date.now() });
          if ("tags" in f && !Array.isArray(f.tags))
            e.tags = String(f.tags || "").split(",").map((s) => s.trim()).filter(Boolean);
        }
        return e;
      },
      "turnnote",
      Object.assign({ id, by: myName() }, f, "tags" in f ? { tags: Array.isArray(f.tags) ? f.tags.join(",") : f.tags } : {})
    ),
    /* Mọi lượt của cùng một học viên (theo sid ở máy chủ, bản demo theo tên), mới nhất trước */
    turnsOf: (e) => {
      const d = read(false), k = (x) => x.sid ? "s" + x.sid : "n" + String(x.name || "").trim().toLowerCase();
      return e ? d.list.concat(d.hist).filter((x) => x.id !== e.id && k(x) === k(e)).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at)) : [];
    },
    asksOf: (e) => {
      const d = read(false), n = String(e && e.name || "").trim().toLowerCase();
      return e ? d.asks.filter(
        (a) => e.sid && a.sid ? a.sid === e.sid : String(a.name || "").trim().toLowerCase() === n
      ).sort((a, b) => b.at - a.at) : [];
    },
    callNext: (roomId) => both((d) => callNext(d, roomId), "next", { room: roomId }),
    callTo: (id, roomId) => both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (!e || e.status !== "wait" || d.list.some((x) => x.room === roomId && ["in", "call"].includes(x.status))) return null;
        e.status = "call";
        e.room = roomId;
        e.calls = (e.calls || 0) + 1;
        e.callAt = Date.now();
        return e;
      },
      "callto",
      { id, room: roomId }
    ),
    remove: (id) => both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && ["wait", "call"].includes(e.status)) {
          e.status = "skip";
          e.endAt = Date.now();
          e.endWhy = "mentor";
        }
        return e;
      },
      "remove",
      { id }
    ),
    /* brk: Xong lượt, tạm nghỉ (một bước: máy chủ bật tạm nghỉ cùng lúc đóng lượt) */
    /* Quản trị: mời Mentor đang trực phòng này ra và khóa tài khoản (bản demo chỉ đóng phòng) */
    kick: (room) => {
      if (api()) return send("kick", { room });
      const d = load();
      if (d.live) delete d.live[room];
      d.list.forEach((e) => {
        if (e.room === room && (e.status === "call" || e.status === "in")) {
          if (e.status === "in") {
            e.run = 0;
            e.backs = (+e.backs || 0) + 1;
          }
          Object.assign(e, { status: "wait", room: "", want: "", calls: 0, callAt: 0, back: 1 });
        }
      });
      save(d);
      subs.forEach((f) => {
        try {
          f();
        } catch (er) {
        }
      });
      return Promise.resolve({ ok: true, demo: true });
    },
    finishRoom: (roomId, next, brk, lost) => both(
      (d) => {
        const e = d.list.find((x) => x.room === roomId && (x.status === "in" || x.status === "call" && x.fake));
        if (e) {
          finish(d, e, "mentor");
          if (lost) e.lost = 1;
        }
        if (brk && d.live && d.live[roomId]) d.live[roomId].pause = Date.now();
        return next ? callNext(d, roomId) : e;
      },
      "finish",
      { room: roomId, next: next ? "1" : "", brk: brk ? "1" : "", lost: lost ? "1" : "" }
    ),
    breakMs,
    /* Mentor trả lời: vào phần đang chờ (câu hỏi thêm mới nhất nếu có, không thì câu gốc) */
    answer: (id, text, by) => both(
      (d) => {
        const a = d.asks.find((x) => x.id === id);
        if (a) {
          Object.assign(cur(a), { answer: text, ansBy: by || "", ansAt: Date.now() });
          a.status = "ans";
          a.seen = false;
        }
        return a;
      },
      "answer",
      { id, text, by: by || "" }
    ),
    /* Học viên sửa, bổ sung, rút lại câu hỏi khi còn Chờ trả lời; đã có trả lời thì Hỏi thêm (nối tiếp chung một chuỗi) */
    editAsk: (id, text) => both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === "new") {
          const c = cur(a);
          c.text = text;
          c.editedAt = Date.now();
        }
        return a;
      },
      "askedit",
      { id, text }
    ),
    addTo: (id, text, files) => both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === "new") {
          const c = cur(a);
          (c.adds = c.adds || []).push({ text, files: files || [], at: Date.now() });
        }
        return a;
      },
      "askadd",
      { id, text, files: files || [] }
    ),
    withdraw: (id) => {
      const a0 = read().asks.find((x) => x.id === id && x.me), m0 = a0 && a0.more && a0.more.length ? a0.more[a0.more.length - 1] : null;
      const back = a0 && a0.status === "new" && (m0 && !m0.answer ? m0.trial : a0.trial);
      const r = both(
        (d) => {
          const a = d.asks.find((x) => x.id === id && x.me);
          if (a && a.status === "new") {
            if (a.more && a.more.length && !a.more[a.more.length - 1].answer) {
              a.more.pop();
              a.status = "ans";
            } else {
              a.status = "off";
              a.offAt = Date.now();
            }
          }
          return a;
        },
        "withdraw",
        { id }
      );
      if (back) {
        if (api())
          SENT.then((ok) => {
            if (ok) A.mq.backFree();
          });
        else A.mq.backFree();
      }
      return r;
    },
    /* Hỏi thêm: chưa có gói Mentor trả phí thì tính vào số câu hỏi thử (trial) */
    followUp: (id, text, files, trial) => both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === "ans") {
          (a.more = a.more || []).push({ text, files: files || [], at: Date.now(), trial: !!trial });
          a.status = "new";
          a.seen = true;
        }
        return a;
      },
      "followup",
      { id, text, files: files || [], trial: trial ? "1" : "" }
    ),
    cur: (a) => cur(a),
    /* Chuỗi của một câu hỏi (dùng chung app và admin): dấu đã sửa, phần bổ sung, trả lời, các câu hỏi thêm.
       ad: trang quản trị (phần đang chờ trả lời không in câu trả lời, vì ô trả lời nằm ở cột bên) */
    threadHTML: (a, ad) => {
      const E = A.esc, t = when;
      const fl = (L) => L && L.length ? `<span class="mq-files flex flex-wrap gap-1.5">${L.map((f) => `<span class="mq-file">${A.icon.clip(13)} ${E(f.name)}</span>`).join("")}</span>` : "";
      const meta = (c) => (c.editedAt ? `<small class="mq-ed">${E(tx("thEdited", { time: t(c.editedAt) }))}</small>` : "") + (c.adds || []).map((x) => `<div class="mq-add"><small>${E(tx("thAdd", { time: t(x.at) }))}</small>${x.text ? `<p>${E(x.text)}</p>` : ""}${fl(x.files)}</div>`).join("");
      const ans = (c, last) => c.answer && !(ad && last) ? `<div class="mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1"><b>${E(tx("thAns", { who: c.ansBy || "Mentor" }))}</b><p>${E(c.answer)}</p><small class="muted">${t(c.ansAt)}</small></div>` : "";
      const M = a.more || [];
      return meta(a) + ans(a, !M.length) + M.map(
        (m, i) => `<div class="mq-more"><small>${ad ? "Học viên hỏi thêm lúc " + t(m.at) : E(tx("thMore", { time: t(m.at) }))}${m.trial && !ad ? " · " + E(tx("hTrial")) : ""}</small><p>${E(m.text)}</p>${fl(m.files)}${meta(m)}</div>${ans(m, i === M.length - 1)}`
      ).join("");
    },
    seenAll: () => both(
      (d) => {
        d.asks.forEach((a) => {
          if (a.me && a.status === "ans") a.seen = true;
        });
      },
      "seen",
      {}
    ),
    zoom
  };

  // man/mentor/thiet-bi.ts
  var DEV = { mic: "", cam: "", noti: "" };
  try {
    Object.assign(DEV, JSON.parse(sessionStorage.getItem("itts-mq-dev") || "{}"));
  } catch (e) {
  }
  var devSave = () => {
    try {
      sessionStorage.setItem("itts-mq-dev", JSON.stringify(DEV));
    } catch (e) {
    }
    subs.forEach((f) => {
      try {
        f();
      } catch (e) {
      }
    });
  };
  var notiSt = () => !("Notification" in window) ? "na" : Notification.permission === "granted" ? "ok" : Notification.permission === "denied" ? "block" : "";
  var devPeek = () => {
    DEV.noti = notiSt();
    if (!navigator.permissions || !navigator.permissions.query) return;
    [
      ["microphone", "mic"],
      ["camera", "cam"]
    ].forEach(
      ([n, k]) => navigator.permissions.query({ name: n }).then((p) => {
        const v = p.state === "granted" ? "ok" : p.state === "denied" ? "block" : DEV[k] === "none" ? "none" : "";
        if (v !== DEV[k]) {
          DEV[k] = v;
          devSave();
        }
      }).catch(() => {
      })
    );
  };
  var ASK = "";
  var devCheck = () => {
    const md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) {
      DEV.mic = DEV.cam = "na";
      devSave();
      return Promise.resolve(DEV);
    }
    ASK = "mc";
    devSave();
    const stop = (s) => s.getTracks().forEach((t) => t.stop());
    const why = (e) => e && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "block" : "none";
    return md.getUserMedia({ audio: true, video: true }).then((s) => {
      stop(s);
      DEV.mic = "ok";
      DEV.cam = "ok";
    }).catch((e) => {
      if (why(e) === "block") {
        DEV.mic = "block";
        DEV.cam = "block";
        return;
      }
      return md.getUserMedia({ audio: true }).then((s) => {
        stop(s);
        DEV.mic = "ok";
        DEV.cam = "none";
      }).catch((e2) => {
        DEV.mic = why(e2);
        DEV.cam = "none";
      });
    }).then(() => {
      ASK = "";
      devSave();
      return DEV;
    });
  };
  var devNoti = () => !("Notification" in window) ? Promise.resolve("na") : (ASK = "noti", devSave(), Promise.resolve(Notification.requestPermission()).catch(() => "").then(() => {
    ASK = "";
    DEV.noti = notiSt();
    devSave();
    return DEV.noti;
  }));
  var devBox = (o) => {
    o = o || {};
    const D = DEV, I = A.icon || {}, H = (k) => A.esc(tx(k)), act = o.act || (() => ""), tour = o.tour ? ` data-tour-at="${o.tour}"` : "";
    const ic = (n) => I[n] ? I[n](16) : "";
    const again = `<button type="button" class="mq-dev-a [background:none] [border:0] p-0 text-blu underline cursor-pointer [font:inherit] mq-dev-again" ${act("check")}>${H("dAgain")}</button>`;
    const bad = (icn, title, text) => `<div class="mq-dev bad"${tour} role="status">${ic(icn)}<span><b>${H(title)}</b><br>${H(text)}<br>${again}</span></div>`;
    if (ASK)
      return `<div class="mq-dev asking"${tour} role="status"><i class="co-spin" aria-hidden="true"></i><span>${H(ASK === "noti" ? "dAskNoti" : "dAsking")}</span></div>`;
    if (D.mic === "block" || D.cam === "block")
      return bad("lock", D.mic === "block" && D.cam === "block" ? "dBlkBoth" : D.mic === "block" ? "dBlkMic" : "dBlkCam", devHelp());
    if (D.mic === "na") return bad("micOff", "dUnsupT", "dUnsup");
    if (D.mic === "none") return bad("micOff", "dNoneT", "dNoneText");
    if (D.mic === "ok" && (D.cam === "ok" || D.cam === "none" || D.cam === "na")) {
      const noCam = D.cam !== "ok", notiOk = D.noti === "ok";
      const key = noCam ? "dReadyNoCam" : notiOk ? "dReady" : "dReadyMc";
      const tail = notiOk || D.noti === "na" ? "" : D.noti === "block" ? `<span class="mq-dev-sub text-13 text-mute">${H("dNotiBlk")}</span>` : `<button type="button" class="mq-dev-a [background:none] [border:0] p-0 text-blu underline cursor-pointer [font:inherit]" ${act("noti")}>${H("dNotiBtn")}</button>`;
      return `<div class="mq-dev ok"${tour} role="status">${ic("check")}<span>${H(key)}</span>${tail}</div>`;
    }
    return `<div class="mq-dev"${tour}>${ic("mic")}<span>${H(o.need || "dNeed")}</span><button type="button" class="btn btn-sm b-o" ${act("allow")}>${H("dAllow")}</button></div>`;
  };
  var devHelp = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "dHelpIos" : /Android/i.test(navigator.userAgent) ? "dHelpAnd" : "dHelpPc";
  setTimeout(devPeek, 0);
  Object.assign(A.mq, { dev: () => DEV, devCheck, devNoti, devHelp, devPeek, devBox });

  // man/mentor/tab.ts
  var TAB = Math.random().toString(36).slice(2);
  var tabKey = (k) => "itts-mq-tab-" + k;
  var tabGet = (k) => {
    try {
      return JSON.parse(localStorage.getItem(tabKey(k)) || "null") || {};
    } catch (e) {
      return {};
    }
  };
  var tabSet = (k, id, more) => {
    try {
      if (id) localStorage.setItem(tabKey(k), JSON.stringify(Object.assign({ t: TAB, id, at: Date.now() }, more)));
      else if (tabGet(k).t === TAB) localStorage.removeItem(tabKey(k));
    } catch (e) {
    }
  };
  var tabOther = (k, id) => {
    const v = tabGet(k), ago = Date.now() - v.at;
    return !!v.t && v.t !== TAB && (!id || v.id === id) && ago > -4e3 && ago < 4e3;
  };
  var RUNG = { r: 0 };
  var tabRing = (id, gap) => {
    if (tabOther("chuong", id)) return -1;
    let v = tabGet("chuong");
    if (v.id !== id || RUNG.id === id && RUNG.r > v.r) v = RUNG;
    const old = v.id === id, now = Date.now(), due = !old || now - v.r >= gap, n = old ? +v.n || 0 : 0;
    RUNG = { id, r: due ? now : v.r, n: due ? n + 1 : n };
    tabSet("chuong", id, { r: RUNG.r, n: RUNG.n });
    return due ? n : -1;
  };
  addEventListener(
    "pagehide",
    () => ["chuong", "vao", "phong"].forEach((k) => {
      const v = tabGet(k);
      if (v.t !== TAB) return;
      if (k === "chuong") {
        try {
          localStorage.setItem(tabKey(k), JSON.stringify(Object.assign(v, { at: 0 })));
        } catch (e) {
        }
      } else tabSet(k, "");
    })
  );
  Object.assign(A.mq, { tabSet, tabOther });

  // man/mentor/bao-luot.ts
  function batBaoLuot() {
    addEventListener("pointerdown", ac, { once: true, capture: true });
    let shutK = "", leftK = "", bar = null, pop = null, lastCall = "", hid = "", base = "", flip = 0, autoGo = false, noti = null, eng = "", loiAt = 0;
    const engage = (id) => {
      if (!id && eng) {
        loiAt = Date.now() + 2e3;
        hid = "";
        tabSet("vao", "");
        try {
          localStorage.removeItem("itts-mq-an");
        } catch (x) {
        }
      }
      eng = id || "";
      if (eng) {
        tabSet("vao", eng);
        stopRing();
        closePop();
        unflash();
        if (bar) {
          bar.remove();
          bar = null;
        }
        closeNoti();
      }
    };
    const closeNoti = () => {
      if (noti) {
        try {
          noti.close();
        } catch (x) {
        }
        noti = null;
      }
    };
    const unflash = () => {
      if (base) {
        document.title = base;
        base = "";
      }
    };
    const closePop = () => {
      if (pop) {
        pop.remove();
        pop = null;
      }
    };
    function dangVao(e) {
      return eng === e.id || tabOther("vao", e.id) || +e.ackAt > loiAt + 1e3 && +e.ackAt >= e.callAt - 1e3 && Date.now() - e.ackAt < 15e3;
    }
    VAO.dang = dangVao;
    const an = () => {
      hid = lastCall;
      stopRing();
      closePop();
      try {
        localStorage.setItem("itts-mq-an", hid);
      } catch (x) {
      }
    };
    const daAn = (key) => {
      if (hid !== key) {
        try {
          if (localStorage.getItem("itts-mq-an") === key) {
            hid = key;
            stopRing();
          }
        } catch (x) {
        }
      }
      return hid === key;
    };
    const go = () => {
      an();
      if (/^#\/hoi-mentor/.test(A.loc.hash)) {
        const b = document.querySelector('[data-mqa="enter"]');
        if (b) b.click();
      } else {
        autoGo = true;
        A.loc.hash = "#/hoi-mentor";
      }
    };
    document.addEventListener("click", (ev) => {
      const b = ev.target.closest && ev.target.closest("[data-mqal]");
      if (!b) return;
      ev.preventDefault();
      if (b.dataset.mqal === "go") go();
      else {
        an();
        loop();
      }
    });
    document.addEventListener("keydown", (ev) => {
      if (pop && ev.key === "Escape") {
        an();
        loop();
      }
    });
    const popHTML = (e, r, left) => `<section class="dlg dlg-mqcall" role="alertdialog" aria-modal="true" aria-labelledby="mqal-t" aria-describedby="mqal-d">
      <button class="dlg-x" data-mqal="hide" aria-label="${A.esc(tx("alHide"))}">×</button>
      <div class="mup-head flex items-center gap-3">${A.cam ? A.cam("combo", 72) : ""}<div class="cb-badge self-center text-13">${A.icon.bell(14)} ${A.esc(tx("cbTitle"))}</div></div>
      <h2 id="mqal-t">${A.esc(tx("cTitle", { room: roomLabel(r) }))}</h2>
      <div class="mqal-cd flex flex-col items-center justify-center w-30 h-30 rounded-[50%] bg-redT text-redI" aria-hidden="true"><b data-mqal-cd>${left}</b><small>${A.esc(tx("alSecs"))}</small></div>
      <p class="muted" id="mqal-d">${A.esc(tx("alText", { s: left, n: e.calls, m: +cfg().maxCalls || 2 }))}</p>
      <div class="dlg-acts"><button class="btn b-r mqal-go text-18 px-6.5 py-3.5 min-h-13.5" data-mqal="go">${A.icon.video(20)} ${A.esc(tx("cEnter"))}</button></div>
      <small class="muted text-13">${A.esc(tx(DEV.mic === "ok" ? "alReady" : "alNoMic"))}</small></section>`;
    const loop = () => {
      poll();
      let d;
      try {
        d = read();
      } catch (e2) {
        return;
      }
      const e = mine(d), onPage = /^#\/hoi-mentor/.test(A.loc.hash);
      if (e && e.status === "call") {
        const key = e.id + ":" + e.calls, r = rooms().find((x) => x.id === e.room) || void 0;
        const left = Math.max(0, Math.ceil(((+cfg().callSecs || 30) * 1e3 - (Date.now() - e.callAt)) / 1e3));
        if (key !== lastCall) {
          lastCall = key;
          if (document.hidden && DEV.noti === "ok" && !dangVao(e)) {
            try {
              closeNoti();
              const n = noti = new Notification(tx("cbTitle"), {
                body: tx("cbSub", { room: roomLabel(r), s: left, n: e.calls, m: +cfg().maxCalls || 2 }),
                tag: "itts-mq",
                requireInteraction: true
              });
              n.onclick = () => {
                window.focus();
                n.close();
                A.loc.hash = "#/hoi-mentor";
              };
            } catch (x) {
            }
          }
        }
        if (eng === e.id) tabSet("vao", eng);
        if (dangVao(e)) {
          stopRing();
          closePop();
          unflash();
          closeNoti();
          if (bar) {
            bar.remove();
            bar = null;
          }
        } else {
          daAn(key);
          {
            const C = hid !== key && ac(), keu = C && C.state === "running", rung = !!C && !keu && !document.hidden;
            if (keu || rung) {
              const n = tabRing(key, Math.max(6, +cfg().ringSecs || 10) * 1e3), lastC = e.calls > 1 && e.calls >= (+cfg().maxCalls || 2);
              if (n >= 0) ring(!n && (e.calls <= 1 || lastC), lastC);
            }
          }
          if (!base || document.title !== base && !document.title.startsWith("(!)")) base = document.title;
          flip++;
          document.title = flip % 2 ? "(!) " + tx("alTab") : base;
          const inSdk = onPage && document.querySelector(".mq-zhost");
          if (hid !== key && !inSdk) {
            if (!pop) {
              pop = document.createElement("div");
              pop.className = "dlg-back mq-alert";
              document.body.appendChild(pop);
              pop.innerHTML = popHTML(e, r, left);
              const f = pop.querySelector(".mqal-go");
              if (f) f.focus();
            } else {
              const c = pop.querySelector("[data-mqal-cd]");
              if (c) c.textContent = String(left);
              const p = pop.querySelector("#mqal-d");
              if (p) p.textContent = tx("alText", { s: left, n: e.calls, m: +cfg().maxCalls || 2 });
            }
          } else closePop();
          if (!onPage && !pop) {
            if (!bar) {
              bar = document.createElement("div");
              bar.className = "mq-callbar";
              bar.setAttribute("role", "alert");
              document.body.appendChild(bar);
            }
            bar.innerHTML = `<span class="w-10 h-10 rounded-[50%] grid place-items-center bg-acT text-acI flex-none">${A.icon.bell(20)}</span><span class="mq-cb-tx flex flex-col flex-1 min-w-0"><b>${A.esc(tx("cbTitle"))}</b><small>${A.esc(tx("cbSub", { room: roomLabel(r), s: left, n: e.calls, m: +cfg().maxCalls || 2 }))}</small></span><button class="btn btn-sm b-r" data-mqal="go">${A.esc(tx("cbBtn"))}</button>`;
          } else if (bar) {
            bar.remove();
            bar = null;
          }
        }
      } else {
        if (lastCall) stopRing();
        closePop();
        unflash();
        closeNoti();
        if (bar) {
          bar.remove();
          bar = null;
        }
        if (!e || e.status !== "in") {
          if (eng) tabSet("vao", "");
          eng = "";
        }
        const lm = lastMine(d), lk = lastCall.split(":")[0];
        if (lk && lm && lm.id === lk && lm.status === "skip" && lm.endWhy === "nocall") {
          stopRing();
          if (!onPage && A.toast)
            A.toast(tx("nNoCall", { n: +cfg().maxCalls || 2 }), {
              type: "warn",
              long: true,
              key: "mq-nocall"
            });
        }
        if (lk && (!lm || lm.id !== lk || lm.status !== "call")) lastCall = "";
        const tellShut = (t) => {
          clip(CHIME);
          if ((!onPage || scrollY > 300) && A.toast)
            A.toast(t, {
              type: "warn",
              long: true,
              key: "mq-shut",
              action: onPage ? void 0 : {
                label: tx("tSee"),
                fn: () => {
                  A.loc.hash = "#/hoi-mentor";
                }
              }
            });
        };
        if (e && shut(e) && liveNow().length) {
          if (shutK !== e.id + e.want) {
            shutK = e.id + e.want;
            tellShut(tx("wShut", { room: roomLabel(roomsAll().find((x) => x.id === e.want)) }));
          }
        }
        if (e) leftK = e.id;
        else if (leftK) {
          if (lm && lm.id === leftK && lm.status === "left" && lm.endWhy === "closed")
            tellShut(tx(A.mq.noQ(lm.text) ? "nClosedNo" : "nClosed", { next: askTxt() }));
          leftK = "";
        }
      }
      try {
        const inRm = (() => {
          const m0 = mine(d);
          return !!(m0 && m0.status === "in" && document.querySelector(".mq-tools"));
        })();
        if (A.mhwSync)
          A.mhwSync(
            d.list.concat(d.hist).filter((x) => x.me && x.hw && x.hw.t),
            (h, x) => inRm ? null : A.toast(tx("hwNew", { who: x.noteBy || "Mentor", dang: ((A.QTYPES || {})[h.t] || {}).name || "" }), {
              type: "info",
              long: true,
              action: {
                label: tx("tSee"),
                fn: () => {
                  A.loc.hash = A.url.practice();
                }
              }
            })
          );
        const got = d.list.concat(d.hist).filter((x) => x.me && x.noteAt && (x.tip || (x.docs || []).length)), top = got.reduce((m, x) => x.noteAt > m.noteAt ? x : m, { noteAt: 0 });
        const seen = +localStorage.getItem("itts-mq-tipseen") || 0;
        if (top.noteAt > seen) {
          localStorage.setItem("itts-mq-tipseen", String(top.noteAt));
          if (seen && !inRm)
            A.toast(tx("tipNew", { who: top.noteBy || "Mentor" }), {
              type: "info",
              long: true,
              action: {
                label: tx("tSee"),
                fn: () => {
                  A.loc.hash = A.url.mentor();
                }
              }
            });
        } else if (!seen) localStorage.setItem("itts-mq-tipseen", "1");
      } catch (x) {
      }
      if (onPage && autoGo) {
        const b = document.querySelector('[data-mqa="enter"]');
        if (b) {
          autoGo = false;
          b.click();
        } else if (!e || e.status !== "call") autoGo = false;
      }
      ngheGiay.forEach((f) => f(d));
    };
    const ngheGiay = /* @__PURE__ */ new Set(), moiGiay = (f) => {
      ngheGiay.add(f);
      return () => ngheGiay.delete(f);
    };
    Object.assign(A.mq, { ring, engage, stopRing, moiGiay });
    setInterval(loop, 1e3);
    addEventListener("storage", (ev) => {
      if (ev.key === KEY || ev.key === "itts-mq-an" || ev.key === tabKey("vao")) loop();
    });
    subs.push(loop);
  }

  // man/mentor/ghi-chu-cu.ts
  var migrateNotes = () => {
    if (!A.store || !consent()) return;
    const st = A.store.get(), Ls = st.lessons || {}, moved = [];
    let changed = false;
    Object.keys(Ls).forEach((sid) => {
      const L = Ls[sid];
      if (!L || !Array.isArray(L.notes) || !L.notes.length) return;
      const S = A.findSession && A.findSession(sid);
      L.notes.forEach((n) => {
        const t = String(n || "").trim(), m = t.match(/^(Phần \d+[^:]*):\s*(.*)$/), body = (m ? m[2] : t).trim();
        if (!body) return;
        const g = ((m ? m[1] : "") + " " + body).toLowerCase(), sk = cfg().skills || [];
        const skill = /read|đọc/.test(g) ? "Đọc" : /listen|nghe/.test(g) ? "Nghe" : /writ|viết/.test(g) ? "Viết" : /speak|nói|pronun|phát âm/.test(g) ? "Nói" : /vocab|grammar|ngữ pháp|từ vựng|noticing/.test(g) ? "Ngữ pháp, từ vựng" : "";
        moved.push({
          skill: sk.includes(skill) ? skill : "Câu hỏi",
          text: body,
          ctx: { where: (S ? "Bài " + S.no : "") + (m ? (S ? " · " : "") + m[1] : "") },
          from: "note",
          back: [sid, String(n)]
        });
      });
      L.notes = [];
      changed = true;
    });
    if (!changed) return;
    A.store.save();
    moved.forEach((q) => {
      A.mq.ask(q);
      A.mq.sent().then((ok) => {
        if (ok || !q.back) return;
        const L = A.store.lesson(q.back[0]);
        (L.notes = L.notes || []).push(q.back[1]);
        A.store.save();
      });
    });
  };

  // man/mentor/index.ts
  if (!window.ITTS_ADMIN) {
    setTimeout(() => {
      try {
        migrateNotes();
      } catch (e) {
      }
    }, 0);
    batBaoLuot();
  }
})();
