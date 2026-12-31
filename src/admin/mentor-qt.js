/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Phần Mentor của trang quản trị, Cổng Mentor, mã nguồn: next/man/mentor/dieu-hanh/quan-tri.ts · dấu 1819ea194bfb1c0f */
"use strict";
(() => {
  // man/mentor/gio.ts
  var A = window.App;
  var VN = 7 * 36e5;
  var TX0 = Object.fromEntries((A.MQ_TEXT || []).map((x) => [x[0], x[2]]));

  // man/mentor/dieu-hanh/trang-thai.ts
  var K = {};
  var PORTAL = window.ITTS_PORTAL === "mentor";
  var esc = (s) => A.esc(s);
  var mqSS = (k, v) => {
    try {
      if (v === void 0) return sessionStorage.getItem("itts-mq-" + k) || "";
      if (v) sessionStorage.setItem("itts-mq-" + k, v);
      else sessionStorage.removeItem("itts-mq-" + k);
    } catch (e) {
    }
    return v || "";
  };
  var S = {
    mqAsk: "new",
    /* Chọn lại học viên đã gặp hôm nay (anh chọn phương án A, 16/12/2026): mqSel = id lượt đã xong đang xem lại ('' = lượt hiện tại);
       mqNTab = thẻ đang mở của ô soạn (note Ghi chú riêng, tip Lời dặn học viên) */
    mqSel: "",
    mqNTab: "note",
    mqQOpen: false,
    mqCredBy: A.mq && localStorage.getItem(A.mq.BYK) || "",
    /* ---------------- Ca trực trong Điều hành buổi: Zoom ngay trong trang (vai chủ trì khi máy chủ có app Server-to-Server OAuth), người đang trong phòng, đồng hồ lượt, mời / xong lượt / cộng bù ---------------- */
    mqHostRoom: "",
    mqZ: { st: "" },
    mqSig: "",
    mqAdm: {},
    mqOddSeen: "",
    mqSeenW: null,
    /* Bíp ngắn khi có người lạ vào phòng chờ Zoom */
    /* Âm thanh gọi thầy: một AudioContext dùng chung, mở khóa bằng lần bấm Vào trực (trình duyệt chỉ cho phát tiếng sau khi người dùng bấm).
       mqSnd: '' chưa thử, 'ok' kêu được, 'block' trình duyệt đang chặn (hiện nút Bật âm thanh) */
    mqAC: null,
    mqSnd: "",
    mqOn: [],
    mqTieng: 0,
    mqRing: null,
    mqRingAt: 0,
    mqRingN: 0,
    mqRingOff: 0,
    mqAutoZ: 0,
    mqIdleAt: 0,
    /* Khối báo hết ca trong thanh ca trực (khối Ca trực gần mqGoLive tính trạng thái mỗi 5 giây) */
    mqShSt: null,
    mqShIdle: 0,
    mqIdleCd: 0,
    /* Báo Mentor chắc chắn (trang có thể đang ở tab khác): chữ, bíp, nháy tiêu đề tab, thông báo trình duyệt */
    mqFlashT: 0,
    mqTitle0: "",
    mqNewT: "",
    mqNewIds: [],
    mqInSeen: null,
    mqOddT: {},
    mqOkU: (() => {
      try {
        return JSON.parse(sessionStorage.getItem("itts-mq-oku") || "{}") || {};
      } catch (e) {
        return {};
      }
    })(),
    mqLastIn: null,
    mqPrevSt: "",
    mqGoneTm: 0,
    mqGoneWarned: mqSS("gwarn"),
    mqGoneWait: mqSS("gwait"),
    /* Trạng thái lượt hiện tại cho mentor (16/12/2026, anh hỏi): call = đang gọi, conn = học viên đã bấm Vào phòng / đang ở phòng chờ Zoom,
       in = trong phòng, left = học viên đã rời Zoom (bấm Kết thúc hoặc thoát) mà máy chủ chưa báo xong lượt. mqWasIn: lượt nào đã từng thấy trong Zoom; mqCall0: callAt lúc mới gọi */
    mqPzLast: -1,
    mqPzManual: false,
    mqCurSt: "",
    mqCurId: "",
    mqWasIn: {},
    mqCall0: {},
    mqLeftPoll: "",
    mqGoneAt: 0,
    mqFrz: null,
    mqAutoT: 0,
    /* Cấu hình Zoom ở Đang trực (zoom-cau-hinh.ts): máy chủ trả tình trạng, không bao giờ có khóa */
    ZCF: null,
    zcfBusy: "",
    zcfErr: "",
    zcfAt: 0,
    ME: null,
    MESTAT: null,
    MEISS: [],
    MEERR: "",
    mpBusy: false,
    mpQ: "",
    mpEdit: "",
    mpKind: "",
    mpAt: 0,
    mpSlowT: 0,
    mpFail: 0,
    TEAMDEMO: {},
    demoDirty: false,
    TEAM: null,
    teamSrc: "",
    TEAMISS: [],
    teamDirty: false,
    teamCodes: {},
    teamBusy: false,
    teamAt: 0,
    /* Thẻ Token dùng thử: ô token + chọn tên Mentor; token trống = tắt (cổng ẩn dòng gợi ý) */
    /* Khung trang của Cổng Mentor: menu 5 trang, thẻ người dùng (tên, trạng thái, đăng xuất), thanh trên gọn */
    mpSrvSeen: "",
    mpSrvOkAt: 0,
    /* Admin › Mentor › Đang trực (16/12/2026, anh: "đã có trang mentor rồi, trang này chỉ cần 1 quyền là kick giảng viên ra không cho vào lại"):
       chỉ theo dõi các phòng; Mentor điều hành lượt, ghi chú, trả lời tin nhắn hỏi ở Cổng Mentor. Một thao tác: Mời ra và khóa
       (máy chủ act kick: đóng phòng, học viên đang gặp về đầu hàng chờ, tài khoản Mentor chuyển Tạm khóa). Giữ bảng Cộng bù vì chỉ quản trị làm */
    mqKicked: null,
    mqDockRaf: 0,
    mqDockH: 0,
    mqDockBar: null,
    /* Điện thoại, bàn di: chụm hoặc mở hai ngón trên khung nổi để đổi cỡ (giữ góc phải dưới) */
    mqPinch: null,
    /* Ca trực (anh hỏi 18/12/2026, chuyên gia vận hành góp ý): báo trước khi hết giờ, báo lúc hết giờ, tự kết thúc ca khi hết giờ mà phòng rảnh,
       và lần mở lại sau khi máy chủ tự tắt phòng (đóng tab, máy ngủ, mất mạng quá 3 phút, MQ_LIVE_MS trong mentor.gs) thì nói rõ ca đã kết thúc.
       itts-mq-was: lần cuối thấy mình đang trực; itts-mq-autoend: ca tự kết thúc vì lý do gì. Ngưỡng sửa ở admin › Khung giờ & phòng (endWarnMins, idleEndMins) */
    mqAutoWhy: "",
    /* Bấm Kết thúc ca khi còn người chờ hoặc đang trong lượt: hỏi lại, nêu số người và họ sẽ ra sao (22/12/2026). Không còn ai cũng hỏi một câu: kết thúc ca là đăng xuất, bấm nhầm phải nhập lại mã (vòng chấm 10) */
    mqBye: null,
    mqByeN: null,
    /* Báo hết ca nằm NGAY TRONG thanh ca trực của trang Điều hành (anh 18/12/2026: "mấy ai liếc lên góc đó để xem thông báo"), cùng kiểu khối vàng học viên vắng (.mqs-gone).
       Đang ở trang Điều hành: chỉ bíp (và thông báo của máy khi tab ẩn), không thẻ góc. Đang ở trang khác của cổng: thẻ góc có nút, để không lỡ */
    mqHbBoot: false,
    mqEndK: "",
    mqShSig: "",
    mqShT: null,
    /* Điều hành buổi: chạy luật mỗi giây (gọi lại, hết lượt), đếm giây tại chỗ; vẽ lại khi hàng chờ đổi mà người dùng không đang gõ */
    /* Dấu trạng thái trang Điều hành buổi: đổi thì vẽ lại (tính cả lúc vẽ, để kết quả hỏi máy chủ về trước khi đồng hồ chạy vẫn được vẽ) */
    mqPres: ""
  };

  // man/mentor/dieu-hanh/zoom-cau-hinh.ts
  var nhan = (r) => {
    S.zcfBusy = "";
    S.zcfAt = Date.now();
    if (r && r.zcf) {
      S.ZCF = r.zcf;
      S.zcfErr = "";
    } else
      S.zcfErr = !r ? "Máy chủ chưa trả lời. Kiểm tra mạng rồi bấm Kiểm tra lại." : r.error === "uid" || r.error === "action" ? "Máy chủ chưa cập nhật bản mới nên chưa cấu hình Zoom ở đây được. Bấm Kiểm tra lại sau vài phút." : r.error === "key" ? "Máy chủ không nhận lần đăng nhập này. Đăng nhập lại ở ô phía trên." : r.error === "busy" ? "Máy chủ đang bận. Bấm Kiểm tra lại sau ít giây." : r.error || "Chưa đọc được cấu hình Zoom.";
  };
  var zoomTai = (force) => {
    if (S.zcfBusy || !force && S.zcfAt) return;
    S.zcfBusy = "Đang hỏi Zoom…";
    A.mq.zoomGet().then((r) => {
      nhan(r);
      if (K.route === "mentorq") K.rerender();
    });
  };
  var tachMoi = (t) => {
    const url = (t.match(/https:\/\/[\w.-]*zoom\.us\/[^\s<>"]+/) || [""])[0], so = (url.match(/\/(?:j|s|w|wc)\/(\d{9,12})/) || t.match(/(?:Meeting ID|ID cuộc họp|Mã cuộc họp)\D{0,4}(\d[\d ]{8,14})/i) || ["", ""])[1].replace(/\D/g, ""), ma = (t.match(/(?:Passcode|Password|Mật mã|Mật khẩu)\s*:\s*([^\s]+)/i) || ["", ""])[1];
    return { url, so, ma };
  };
  var o = (id, ten, V, them = "") => `<label class="qtr-f"><span>${ten}</span><input id="${id}" class="qtr-in" value="${esc(V[id] || "")}" autocomplete="off" spellcheck="false" ${them}></label>`;
  var kin = (id, ten, V) => o(id, ten, V, 'type="password" autocomplete="new-password"').replace('autocomplete="off" ', "");
  var oPhong = (r, V) => o("zp-num-" + r.id, "Số phòng họp (Meeting ID)", V, 'placeholder="Dán cả lời mời Zoom vào đây cũng được"') + o("zp-pw-" + r.id, "Mật mã phòng (Passcode)", V, 'placeholder="Để trống thì máy chủ tự lấy từ Zoom"') + o("zp-url-" + r.id, "Link mời", V, 'placeholder="Không bắt buộc"');
  var loi = (e) => e ? `<p class="mq-err" role="alert">${esc(e)}</p>` : "";
  var hop = (o1, V = {}, e = "") => {
    const go2 = (ev) => {
      if (ev.target && /^z[pk]-/.test(ev.target.id)) V[ev.target.id] = ev.target.value;
    };
    const dan = (ev) => {
      const id = ev.target && ev.target.id || "", t = ev.clipboardData ? ev.clipboardData.getData("text") : "";
      if (!/^zp-(num|url)-/.test(id) || !/zoom\.us|Meeting ID/i.test(t)) return;
      const m = tachMoi(t), p = id.replace(/^zp-(num|url)-/, "");
      if (!m.so && !m.url) return;
      ev.preventDefault();
      Object.entries({ num: m.so, pw: m.ma, url: m.url }).forEach(([k, v]) => {
        const el = document.getElementById(`zp-${k}-${p}`);
        if (el && v) V[el.id] = el.value = v;
      });
    };
    document.addEventListener("input", go2);
    document.addEventListener("paste", dan);
    A.dialog({ title: o1.title, cls: o1.cls, ok: o1.ok, cancel: "Hủy", html: loi(e) + o1.html(V) }).then((ok) => {
      document.removeEventListener("input", go2);
      document.removeEventListener("paste", dan);
      if (!ok) return;
      const truoc = S.ZCF && S.ZCF.old || 0;
      S.zcfBusy = "Đang kiểm tra với Zoom rồi lưu…";
      K.rerender();
      o1.gui(V).then((r) => {
        S.zcfBusy = "";
        if (!r || !r.ok) {
          K.rerender();
          if (!r) {
            S.zcfBusy = "Mạng chậm, đang xem máy chủ đã lưu chưa…";
            K.rerender();
            A.mq.zoomGet().then((z) => {
              nhan(z);
              K.rerender();
              if (z && z.zcf && z.zcf.old !== truoc) {
                Object.keys(V).forEach((k) => delete V[k]);
                A.mq.poll(true);
                o1.xong({});
              } else hop(o1, V, z && z.zcf ? "Mạng chậm, máy chủ chưa lưu. Bấm lại lần nữa." : "Chưa nối được máy chủ nên chưa lưu. Kiểm tra mạng rồi bấm lại.");
            });
            return;
          }
          hop(o1, V, r.error === "key" ? "Máy chủ không nhận lần đăng nhập này. Đăng nhập lại rồi thử lại." : r.error === "busy" ? "Máy chủ đang bận, bấm lại sau ít giây." : r.error || "Chưa lưu được, thử lại sau.");
          return;
        }
        Object.keys(V).forEach((k) => delete V[k]);
        zoomTai(true);
        A.mq.poll(true);
        o1.xong(r);
        K.rerender();
      });
    });
  };
  var tenPhong = (id) => (S.ZCF && S.ZCF.rooms || []).find((r) => r.id === id) || { id, name: id };
  var gtPhong = (V, id) => ({ id, num: (V["zp-num-" + id] || "").trim(), pw: (V["zp-pw-" + id] || "").trim(), url: (V["zp-url-" + id] || "").trim() });
  var zoomBam = (a, b) => {
    if (S.zcfBusy) return;
    if (a === "mqzxem") {
      zoomTai(true);
      return K.rerender();
    }
    const r = tenPhong(b.dataset.room || "");
    if (a === "mqzroom") {
      const V = r.set ? { ["zp-num-" + r.id]: r.num } : {};
      return hop(
        {
          title: (r.set ? "Đổi Zoom của " : "Nối Zoom cho ") + esc(r.name),
          cls: "",
          ok: "Lưu phòng",
          html: (v) => `<div class="flex flex-col gap-3 text-left"><p class="muted m-0">Trên zoom.us, tạo cuộc họp định kỳ, không cố định giờ, có mật mã. Rồi chép lời mời của cuộc họp đó.</p>${oPhong(r, v)}</div>`,
          gui: (v) => {
            const p = gtPhong(v, r.id);
            return A.mq.roomSet(r.id, { num: p.num, pw: p.pw, url: p.url });
          },
          xong: () => {
            K.log((r.set ? "Đổi" : "Nối") + " phòng Zoom của " + r.name);
            A.toast("Đã lưu phòng Zoom của " + r.name);
          }
        },
        V
      );
    }
    if (a === "mqzgo") {
      const con = (S.ZCF && S.ZCF.rooms || []).filter((x) => x.set && x.on && x.id !== r.id).length;
      return hop({
        title: "Gỡ Zoom khỏi " + esc(r.name) + "?",
        cls: "dlg-sm",
        ok: "Gỡ phòng",
        html: () => `<p class="muted">${con ? `${esc(r.name)} sẽ ẩn khỏi trang Hỏi Mentor, Mentor không vào trực phòng này được.` : "Đây là phòng cuối cùng. Gỡ xong học viên không gặp Mentor qua video được, chỉ còn nhắn tin hỏi."} Cuộc họp trên zoom.us vẫn còn.</p>`,
        gui: () => A.mq.roomSet(r.id, { clear: "1" }),
        xong: () => {
          K.log("Gỡ phòng Zoom khỏi " + r.name);
          A.toast("Đã gỡ phòng Zoom khỏi " + r.name);
        }
      });
    }
    if (a === "mqzlui")
      return hop({
        title: "Quay lại cấu hình trước?",
        cls: "dlg-sm",
        ok: "Quay lại",
        html: () => `<p class="muted">Bỏ lần đổi lúc ${esc(A.mq.hm(S.ZCF.old))} ngày ${esc(new Date(S.ZCF.old).toLocaleDateString("vi-VN"))}, dùng lại ${S.ZCF.oldKey ? "tài khoản và phòng Zoom" : "phòng Zoom"} trước đó. Đổi ý thì bấm lại lần nữa.</p>`,
        gui: () => A.mq.zoomSet({ undo: "1", at: S.ZCF.old }),
        xong: () => {
          K.log("Zoom: quay lại cấu hình trước");
          A.toast("Đã quay lại cấu hình Zoom trước");
        }
      });
    if (a === "mqztk") {
      const lanDau = !(S.ZCF && (S.ZCF.sdk.set || S.ZCF.api.set));
      const quyen = ["meeting:read:meeting:admin", "user:read:zak:admin", "meeting:update:meeting:admin"].map((q) => `<code class="mt-1 block">${q}</code>`).join("");
      const P = (S.ZCF && S.ZCF.rooms || []).filter((x) => x.set);
      const khoi = (t, phu, trong) => `<section class="flex flex-col gap-2.5"><div><h3 class="m-0 text-[16px]">${t}</h3><p class="muted m-0">${phu}</p></div>${trong}</section>`;
      return hop({
        title: lanDau ? "Nhập khóa Zoom" : "Đổi tài khoản Zoom",
        cls: "",
        ok: "Kiểm tra và lưu",
        html: (v) => `<div class="flex flex-col gap-5 text-left"><p class="muted m-0">Mở <a href="https://marketplace.zoom.us" target="_blank" rel="noopener">marketplace.zoom.us</a> bằng tài khoản Zoom ${lanDau ? "của trung tâm" : "mới"}, tạo hai app rồi chép khóa vào đây.${lanDau ? "" : " Phần nào để trống thì giữ như cũ."}</p>` + khoi("App Meeting SDK", "Loại General App, bật Meeting SDK. Khóa ở mục App Credentials.", o("zk-sdkId", "Client ID", v) + kin("zk-sdkSec", "Client Secret", v)) + khoi(
          "App Server-to-Server OAuth",
          `Khóa ở mục App Credentials. Ở mục Scopes thêm 3 quyền dưới đây, rồi bấm Kích hoạt (Activate).${quyen}`,
          o("zk-apiAcc", "Account ID", v) + o("zk-apiId", "Client ID", v) + kin("zk-apiSec", "Client Secret", v)
        ) + P.map((x) => khoi("Phòng Zoom mới của " + esc(x.name), "Cần nhập khi sang tài khoản Zoom khác, vì phòng cũ nằm ở tài khoản cũ.", oPhong(x, v))).join("") + "</div>",
        gui: (v) => {
          const f = {}, R = P.map((x) => gtPhong(v, x.id)).filter((x) => x.num || x.pw || x.url);
          ["sdkId", "sdkSec", "apiAcc", "apiId", "apiSec"].forEach((k) => {
            const g = (v["zk-" + k] || "").trim();
            if (g) f[k] = g;
          });
          if (R.length) f.rooms = R;
          return A.mq.zoomSet(f);
        },
        xong: (r2) => {
          const z = r2.zset || {}, thieu = (z.miss || []).length;
          K.log(lanDau ? "Nhập khóa Zoom" : "Đổi tài khoản Zoom");
          A.toast(
            thieu ? "Đã lưu, nhưng app Server-to-Server còn thiếu quyền: " + z.miss.join(", ") + ". Thêm quyền trên Zoom rồi bấm Kiểm tra lại." : z.sdk === "bad" || z.sdk === "" ? "Đã lưu, nhưng chưa kiểm được khóa Meeting SDK. Mở Cổng Mentor, bấm Vào trực để thử phòng." : lanDau && !P.length ? "Đã lưu khóa. Giờ bấm Nối phòng cho từng phòng." : "Đã lưu. Mở Cổng Mentor, bấm Vào trực để thử phòng.",
            { type: thieu || z.sdk === "bad" || z.sdk === "" ? "warn" : "ok", long: true }
          );
        }
      });
    }
  };

  // man/mentor/dieu-hanh/phong.ts
  var mqZAttach = () => setTimeout(() => {
    const s = document.getElementById("mq-zslot");
    if (s && S.mqZ.el && S.mqZ.el.parentNode !== s) s.appendChild(S.mqZ.el);
  }, 0);
  var mqZkSync = (roomId, cur) => {
    const ppl = S.mqZ.st === "on" && S.mqZ.host ? A.mq.zoom.people() : [];
    const cm = cur ? cur.zc && A.mq.zoom.byCode(cur.zc, ppl) || A.mq.zoom.match(cur.name, ppl) || ppl.find((u) => S.mqOkU[u.id] === cur.id) || null : null;
    const cn = A.mq.zoom.conn ? A.mq.zoom.conn() : "Connected", trust = S.mqZ.st === "on" && S.mqZ.ok && S.mqZ.host && (!cn || cn === "Connected");
    A.mq.zxSet(S.mqZ.err ? roomId : "");
    A.mq.zkSet(S.mqZ.st === "on" && S.mqZ.ok ? roomId : "", S.mqZ.host && cm && !cm.hold && cur ? [cur.id] : [], trust);
    return { ppl, cm };
  };
  var mqGoneWarn = 3e4;
  var mqNm = (s) => String(s || "").replace(/\s*\(\d{3,8}\)\s*$/, "");
  function mqZOpen(auto) {
    const room = S.mqHostRoom, rr = A.mq.rooms().find((x) => x.id === room);
    S.mqZ = { st: "joining", auto: auto === true };
    K.rerender();
    A.mq.devCheck().then((D) => D.mic === "block" ? null : A.mq.host(room)).then((res) => {
      if (res === null && A.mq.dev().mic === "block") {
        S.mqZ = { st: "", err: "Mic đang bị chặn nên học viên không nghe được bạn. " + A.mq.tx(A.mq.devHelp()) };
        return K.rerender();
      }
      if (!res || !res.zoom) {
        S.mqZ = {
          st: "",
          err: res && res.error && res.error !== "key" ? res.error : res && res.error === "key" ? "Bạn đăng xuất rồi đăng nhập lại bằng mật khẩu máy chủ nhé." : "Máy chủ chưa phản hồi."
        };
        return K.rerender();
      }
      const el = document.createElement("div");
      el.className = "mqh-zhost";
      el.setAttribute("data-keep", "");
      S.mqZ = { st: "on", el, host: !!res.zoom.zak, why: res.hostWhy || "", wr: res.wr || "", auto: !!S.mqZ.auto };
      K.rerender();
      setTimeout(
        () => A.mq.zoom.join(
          el,
          res.zoom,
          A.mq.myName(),
          () => {
            if (S.mqZ.el === el) {
              S.mqZ = { st: "" };
              K.rerender();
            }
          },
          { img: rr && rr.img || "", mentor: A.mq.myName() }
        ).then(() => {
          if (S.mqZ.el === el) {
            S.mqZ.ok = true;
            K.rerender();
            A.mq.poll(true);
          }
        }).catch((err) => {
          const z = A.mq.zoom.why(err);
          el.remove();
          S.mqZ = {
            st: "",
            err: (z.kind === "notStarted" ? "Máy chủ chưa vào được vai chủ trì, báo quản trị kiểm tra khóa Zoom API." : z.kind === "load" ? "Máy này chưa tải được Zoom. Bạn kiểm tra mạng, tắt tiện ích chặn quảng cáo rồi bấm Thử lại." : z.kind === "sig" ? "Zoom không nhận khóa của phòng. Bạn báo quản trị kiểm tra khóa Zoom." : "Zoom chưa mở được phòng. Bạn bấm Thử lại, vẫn lỗi thì báo sự cố.") + (z.code && z.kind !== "load" ? " (mã " + z.code + ")" : "")
          };
          K.rerender();
        }),
        60
      );
    });
  }
  var mqFlip = (fn) => {
    const Q = () => [...document.querySelectorAll(".mqs-side > section[data-tour-at]")], R0 = {}, K0 = /* @__PURE__ */ new Map();
    Q().forEach((x) => {
      R0[x.dataset.tourAt] = x.getBoundingClientRect().top;
      K0.set(x, x.dataset.tourAt);
    });
    fn();
    Q().forEach((x) => {
      if (K0.has(x) && K0.get(x) !== x.dataset.tourAt)
        x.querySelectorAll(".mqs-today").forEach((u) => {
          u.scrollTop = 0;
        });
    });
    if (!Object.keys(R0).length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Q().forEach((x) => {
      if (!x.animate) return;
      const t0 = R0[x.dataset.tourAt], t1 = x.getBoundingClientRect().top;
      try {
        if (t0 == null)
          x.animate(
            [
              { opacity: 0, transform: "translateY(8px)" },
              { opacity: 1, transform: "none" }
            ],
            { duration: 260, easing: "ease-out" }
          );
        else if (Math.abs(t0 - t1) > 2)
          x.animate([{ transform: `translateY(${t0 - t1}px)` }, { transform: "none" }], { duration: 340, easing: "cubic-bezier(.2,.7,.2,1)" });
      } catch (e) {
      }
    });
  };
  var mqClock = (ms) => {
    const s = ms >= 0 ? Math.ceil(ms / 1e3) : Math.floor(-ms / 1e3);
    return (ms < 0 ? "+" : "") + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };

  // man/mentor/dieu-hanh/cai-dat.ts
  var mqTHint0 = (() => {
    try {
      return !!localStorage.getItem("itts-mq-thint");
    } catch (er) {
      return true;
    }
  })();
  var mqTime = (t) => A.mq.when(t);
  var mqFiles = (L) => L && L.length ? "<br>" + L.map((f) => `<span class="tag">${esc(f.name)}</span>`).join(" ") : "";
  var MQ_CFG_KEYS = [
    "on",
    "slots",
    "days",
    "rooms",
    "turnMins",
    "lastMins",
    "callSecs",
    "breakSecs",
    "maxCalls",
    "maxQueue",
    "autoNext",
    "freeAsks",
    "validMonths"
  ];
  var mqCfgSync = () => {
    if (PORTAL || !A.mq || !A.mq.api() || !localStorage.getItem(A.mq.AKEY)) return;
    if (A.nvQt && A.nvQt.han()) return;
    const C = A.mq.cfg(), o2 = {};
    MQ_CFG_KEYS.forEach((k) => {
      if (C[k] != null) o2[k] = C[k];
    });
    const ban = ((A.CONTENT_PUBLISHED || {}).RULES || {}).selling === true, tat = !ban && localStorage.getItem("itts-mq-tatban") === "1";
    if (ban) o2.ban = 1;
    const j = JSON.stringify(o2), sent = A.mq.api() + j;
    if (!tat && localStorage.getItem("itts-mq-cfgsent") === sent) return;
    A.mq.send("cfg", Object.assign({ cfg: j }, tat ? { tatban: "1" } : {})).then((r) => {
      if (r && r.ok) {
        localStorage.setItem("itts-mq-cfgsent", sent);
        if (tat) localStorage.removeItem("itts-mq-tatban");
      }
    });
  };
  var mqAnsD = {};
  var MQ_WHY = {
    time: "hết giờ lượt",
    self: "học viên rời phòng",
    mentor: "mentor kết thúc",
    nocall: "gọi không vào",
    closed: "hết ca",
    gone: "học viên vắng quá lâu"
  };
  function batDau() {
    A.mqCfg = () => K.W.MENTOR_ROOM;
  }

  // man/mentor/dieu-hanh/ghi-chu.ts
  var mqND = {};
  var MQ_DK = "itts-mqd:";
  var mqDkOk = {};
  var mqNb = (x) => String(x.note || "").trim() + "" + String(x.tip || "").trim() + "" + (+x.rate || 0);
  var mqDkClear = () => {
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith(MQ_DK)) localStorage.removeItem(k);
      });
    } catch (x) {
    }
    [mqND, mqAnsD, mqDkOk].forEach((o2) => Object.keys(o2).forEach((k) => delete o2[k]));
  };
  var dkGet = (k) => {
    try {
      return JSON.parse(localStorage.getItem(MQ_DK + k) || "null");
    } catch (e) {
      return null;
    }
  };
  var dkSet = (k, o2) => {
    try {
      if (o2) localStorage.setItem(MQ_DK + k, JSON.stringify(Object.assign(o2, { at: Date.now() })));
      else localStorage.removeItem(MQ_DK + k);
      mqDkOk[k] = !!o2;
      return true;
    } catch (e) {
      mqDkOk[k] = false;
      return false;
    }
  };
  var mqNdKeep = () => Object.keys(mqND).forEach((id) => {
    const D = mqND[id];
    if (!D || typeof D !== "object" || !("note" in D)) return;
    const k = "n:" + id;
    if (D.dirty) dkSet(k, { d: { note: D.note, tip: D.tip, rate: D.rate, tags: D.tags, docs: D.docs, hw: D.hw }, base: D.base });
    else if (mqDkOk[k]) {
      dkSet(k, null);
      delete mqDkOk[k];
    }
  });
  var mqAnsBase = (a) => String((A.mq.cur(a) || {}).answer || "") + "|" + (a.status || "");
  var mqAnsGet = (a) => {
    if (mqAnsD[a.id] == null) {
      const o2 = dkGet("a:" + a.id);
      if (o2 && o2.base === mqAnsBase(a) && a.status !== "off") {
        mqAnsD[a.id] = o2.v;
        mqDkOk["a:" + a.id] = true;
      } else if (o2) dkSet("a:" + a.id, null);
    }
    return mqAnsD[a.id] != null ? mqAnsD[a.id] : (A.mq.cur(a) || {}).answer || "";
  };
  var mqDraft = (e) => {
    if (mqND[e.id]) return mqND[e.id];
    const D = mqND[e.id] = {
      note: e.note || "",
      tip: e.tip || "",
      rate: e.rate || 0,
      tags: (e.tags || []).slice(),
      docs: (e.docs || []).map((z) => Object.assign({}, z)),
      hw: e.hw ? Object.assign({}, e.hw) : null,
      dirty: false,
      base: mqNb(e)
    };
    const o2 = dkGet("n:" + e.id);
    if (o2 && o2.d && o2.base === D.base && !K.same(o2.d, { note: D.note, tip: D.tip, rate: D.rate, tags: D.tags, docs: D.docs, hw: D.hw })) {
      Object.assign(D, o2.d, { dirty: true });
      mqDkOk["n:" + e.id] = true;
      if (mqLive(e)) setTimeout(() => mqAutoSave(e), 0);
    } else if (o2) dkSet("n:" + e.id, null);
    return D;
  };
  var mqNoteSave = (e, say, auto) => {
    const D = mqDraft(e), docs = D.docs.map((z) => ({ t: String(z.t || "").trim(), u: String(z.u || "").trim() })).filter((z) => z.u);
    const bad = docs.find((z) => !/^https:\/\//.test(z.u));
    if (bad) {
      if (auto) D.bad = 1;
      else A.toast("Link tài liệu phải bắt đầu bằng https://");
      return false;
    }
    D.bad = 0;
    const hw = auto ? void 0 : D.hw ? {
      t: D.hw.t,
      n: Math.max(1, Math.min(30, +D.hw.n || 10)),
      due: D.hw.due || "",
      msg: String(D.hw.msg || "").trim().slice(0, 300),
      b: D.hw.b == null ? null : D.hw.b,
      at: D.hw.at || Date.now()
    } : e.hw ? "" : void 0;
    const base0 = D.base;
    A.mq.turnNote(e.id, Object.assign({ note: D.note.trim(), tip: D.tip.trim(), rate: D.rate || "", tags: D.tags, docs }, hw !== void 0 ? { hw } : {}));
    D.dirty = false;
    D.docs = docs;
    D.sent = (D.sent || 0) + 1;
    D.fail = 0;
    const nth = D.sent;
    D.wait = 1;
    A.mq.sent().then((ok) => {
      if (mqND[e.id] !== D || nth !== D.sent) return;
      D.wait = 0;
      if (ok) {
        mqNdKeep();
        mqNoteSt();
        return;
      }
      D.dirty = true;
      D.fail = 1;
      D.base = base0;
      mqNdKeep();
      mqNoteSt();
      A.toast("Chưa lưu được ghi chú của " + (e.name || "học viên") + ". Nháp vẫn giữ trên máy này.", { type: "warn", key: "mq-note" });
      const x = A.mq.read(false).list.find((z) => z.id === e.id);
      if (x && mqLive(x))
        setTimeout(() => {
          if (D.fail) mqAutoSave(x, true);
        }, 5e3);
      else K.rerender();
    });
    D.base = mqNb(D);
    K.log("Ghi chú lượt Mentor của " + (e.name || e.id));
    if (say)
      A.toast(
        D.hw ? "Đã lưu. Học viên thấy bài luyện được giao trong app" : D.tip || docs.length ? "Đã lưu. Học viên thấy lời dặn và tài liệu trong app" : "Đã lưu ghi chú"
      );
    return true;
  };
  var mqLive = (e) => e.status === "in" || e.status === "call";
  var mqNoteSt = () => {
    if (K.route === "mentorq") K.rerender();
  };
  var mqAutoSave = (e, now) => {
    if (!mqLive(e)) return;
    clearTimeout(S.mqAutoT);
    const go2 = () => {
      const D = mqDraft(e);
      if (D.dirty && !mqNoteSave(e, false, true)) {
        if (D.bad) mqNoteSt();
        return;
      }
      if (!D.dirty) mqNoteSt();
    };
    if (now) go2();
    else S.mqAutoT = window.setTimeout(go2, 1500);
  };
  var mqStars = (n) => n ? "★".repeat(n) + "☆".repeat(5 - n) : "";
  var MQT = () => A.QTYPES || {};
  var mqTypeAvail = (t) => A.allQs ? A.allQs().filter((x) => x.t === t).length : 0;
  var mqWeakest = (P) => {
    const L = P && P.wt || [];
    return L.filter((w) => w[3] && w[2] && w[1] / w[2] < 0.8).sort((a, b) => a[1] / a[2] - b[1] / b[2])[0] || null;
  };
  var MQ_SK = { reading: "Đọc", listening: "Nghe", writing: "Viết", speaking: "Nói", mock: "Thi thử" };
  var mqTestLabel = (t) => {
    let n = String(t.n || "").replace(/\s*\(có (?:bộ đếm|bấm giờ)\)/i, "").trim(), k = MQ_SK[t.k] || "";
    const m = n.match(/^(thi thử[^·]*)·\s*/i);
    if (m) {
      k = m[1].trim().replace(/^thi thử/i, "Thi thử");
      n = n.slice(m[0].length);
    }
    const w = n.match(/^(reading|listening|writing|speaking)\s+/i);
    if (w) {
      k = k || MQ_SK[w[1].toLowerCase()];
      n = n.slice(w[0].length);
    }
    n = n.replace(/^thi thử\s*/i, "") || n;
    if (!k && /thi thử/i.test(String(t.n))) k = "Thi thử";
    return { k: k || "Bài làm", n: n ? n[0].toUpperCase() + n.slice(1) : "" };
  };
  function batDau2() {
    try {
      Object.keys(localStorage).forEach((k) => {
        if (!k.startsWith(MQ_DK)) return;
        let o2 = null;
        try {
          o2 = JSON.parse(localStorage.getItem(k) || "null");
        } catch (e) {
          o2 = null;
        }
        if (!o2 || Date.now() - (+o2.at || 0) > 3 * 864e5) localStorage.removeItem(k);
      });
    } catch (e) {
    }
    addEventListener("pagehide", () => mqNdKeep());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) mqNdKeep();
    });
  }

  // man/mentor/dieu-hanh/cong.ts
  var WD = ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  var vnDay = (t) => new Date((t || Date.now()) + 7 * 36e5).toISOString().slice(0, 10);
  var DEMO_ME = { id: "demo", name: "Mentor mẫu", demo: true, rooms: [], shifts: [] };
  var MP_T0 = Date.now();
  var mpWait = () => !!(A.mq && A.mq.srv() === "wait");
  var mpDemo = () => !A.mq || !A.mq.url() || A.mq.srv() === "no";
  var canRoomP = () => true;
  var mpInit = (n) => String(n || "M").trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase();
  var mpLoad = (force) => {
    if (S.ME && S.ME.demo && !mpDemo() && !mpWait()) {
      S.ME = null;
      S.mpAt = 0;
    }
    if (S.mpBusy || !force && Date.now() - S.mpAt < 6e4 && S.ME) return false;
    if (mpWait() || !force && Date.now() - S.mpFail < 5e3) return false;
    if (mpDemo()) {
      const k = localStorage.getItem(A.mq.AKEY);
      if (!S.ME && k) {
        if (mpTok() && k === mpTok()) {
          S.ME = DEMO_ME;
          if (!localStorage.getItem(A.mq.BYK)) localStorage.setItem(A.mq.BYK, S.ME.name);
        } else {
          localStorage.removeItem(A.mq.AKEY);
          S.MEERR = A.mq.tx("mpTokBad");
        }
      }
      return false;
    }
    if (!localStorage.getItem(A.mq.AKEY)) return false;
    S.mpBusy = true;
    A.mq.send("me").then((r) => {
      S.mpBusy = false;
      S.mpAt = Date.now();
      if (r && r.ok && r.me) {
        S.ME = r.me;
        S.MESTAT = r.stats || null;
        S.MEISS = r.issues || [];
        S.MEERR = "";
        localStorage.setItem(A.mq.BYK, S.ME.name);
      } else if (r && r.error === "key") {
        localStorage.removeItem(A.mq.AKEY);
        mqDkClear();
        S.ME = null;
        S.MEERR = A.mq.tx("mpTokBad");
      } else if (!S.ME) {
        const cu = S.MEERR;
        S.MEERR = "Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";
        S.mpFail = Date.now();
        setTimeout(() => mpLoad(), 5100);
        if (cu === S.MEERR && K.root.querySelector("#mp-code")) return;
      }
      const was = document.querySelector(".mp-login, .mp-boot");
      veGiu();
      if (was && S.ME && A.tourCheck) setTimeout(A.tourCheck, 200);
    });
  };
  var mpTurns = () => {
    const d = A.mq.read(false);
    return d.list.concat(d.hist).filter((e) => ["done", "skip"].includes(e.status) && (!S.ME || S.ME.demo || e.mt === S.ME.id)).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at));
  };
  var mpStatsNow = () => {
    let tk = S.MESTAT;
    if (!tk || S.ME && S.ME.demo) {
      tk = { n: 0, m: 0, d: {}, rs: 0, rn: 0 };
      mpTurns().filter((e) => e.status === "done").forEach((e) => {
        tk.n++;
        tk.m += Math.round(((e.endAt || 0) - (e.inAt || e.endAt || 0)) / 6e4);
        const k = vnDay(e.endAt || e.at);
        tk.d[k] = (tk.d[k] || 0) + 1;
        if (e.rate) {
          tk.rs += e.rate;
          tk.rn++;
        }
      });
    }
    const sum = (n) => {
      let t = 0;
      for (let i = 0; i < n; i++) t += (tk.d || {})[vnDay(Date.now() - i * 864e5)] || 0;
      return t;
    };
    return { today: sum(1), w: sum(7), m30: sum(30), n: tk.n || 0, mins: tk.m || 0, avg: tk.rn ? Math.round(tk.rs / tk.rn * 10) / 10 : 0, rn: tk.rn || 0 };
  };
  var mpRoomName = (id) => {
    const r = A.mq.rooms().concat(A.mq.roomsAll ? A.mq.roomsAll() : []).find((x) => x.id === id);
    return r ? A.mq.roomName(r) : id || "Phòng nào cũng được";
  };
  var mpMyLive = () => A.mq.rooms().find((r) => {
    const L = A.mq.liveBy(r.id);
    return L && L.mine;
  });
  var mpTok = () => mpDemo() ? String(S.TEAMDEMO.tok || "") : String((A.mq.net() || {}).tok || "");
  var veGiu = () => {
    const O2 = ["mp-sdt", "mp-code"].map((id) => [id, (K.root.querySelector("#" + id) || {}).value || ""]), o2 = document.activeElement && document.activeElement.id;
    K.render();
    O2.forEach(([id, v]) => {
      const i = K.root.querySelector("#" + id);
      if (i && v) i.value = v;
      if (i && id === o2) i.focus();
    });
  };
  var mpTokGo = () => {
    const v = String((K.root.querySelector("#mp-code") || {}).value || "").trim(), NV = A.nvQt;
    if (NV.mpSdt) {
      const u = K.root.querySelector("#mp-sdt"), sdt = String((u || {}).value || "");
      const xong = (loi2) => {
        S.MEERR = loi2;
        if (!loi2) mpLoad(true);
        K.render();
        const i = K.root.querySelector("#mp-sdt");
        if (loi2 && i) i.value = sdt;
      };
      return A.busyBtn(
        NV.vao(sdt, v).then(xong, () => xong("Trình duyệt này không đăng nhập được. Bạn dùng Chrome, Safari hoặc Edge bản mới.")),
        K.root.querySelector(".mp-go")
      );
    }
    if (v.length < 8) {
      S.MEERR = A.mq.tx("mpTokShort");
      K.render();
      const i = K.root.querySelector("#mp-code");
      if (i) {
        i.value = v;
        i.focus();
      }
      return;
    }
    localStorage.setItem(A.mq.AKEY, v);
    S.MEERR = "";
    mpLoad(true);
    K.render();
  };
  var mpPing = () => {
    const NN = A.mq.net(), first = typeof NN.tok !== "string";
    NN.pinging = true;
    NN.pingAt = Date.now();
    A.mq.send("ping").then(() => {
      const N2 = A.mq.net();
      N2.pinging = false;
      if (typeof N2.tok !== "string") N2.tok = "";
      if (first && !S.ME) {
        if (document.querySelector(".mp-login, .mp-boot")) veGiu();
      }
    });
  };
  function batDau3() {
    if (PORTAL && A.mq) {
      let mpNavLast = "";
      const f = () => {
        if (!S.ME) return;
        const x = K.mpNavN(), k = x.n + "|" + x.t;
        if (k !== mpNavLast) {
          mpNavLast = k;
          K.navRedraw();
        }
      };
      A.mq.onSync(f);
      setInterval(f, 2e3);
    }
    if (PORTAL && A.mq)
      A.mq.onLocked = () => {
        if (!S.ME || S.ME.demo) return;
        try {
          A.mq.zoom.leave();
        } catch (e) {
        }
        if (S.mqZ.el) S.mqZ.el.remove();
        S.mqZ = { st: "" };
        S.mqHostRoom = "";
        mqShiftClear();
        localStorage.removeItem(A.mq.AKEY);
        S.ME = null;
        S.MEERR = A.mq.tx("mpTokLocked");
        K.render();
      };
    K.root.addEventListener("submit", (e) => {
      const f = e.target.closest && e.target.closest("[data-mpform]");
      if (!f) return;
      e.preventDefault();
      mpTokGo();
    });
    setInterval(() => {
      if (!PORTAL || !A.mq) return;
      const s = A.mq.srv() + (S.ME ? 1 : 0);
      if (s !== S.mpSrvSeen) {
        S.mpSrvSeen = s;
        if (!(document.activeElement && /^mp-(code|sdt)$/.test(document.activeElement.id))) {
          mpLoad();
          veGiu();
        }
      }
      if (S.ME && K.route === "mhome" && !document.querySelector(".dlg-back")) {
        A.mq.poll();
      }
      const lg = !S.ME && document.querySelector(".mp-login, .mp-boot"), NN = A.mq.net();
      if (NN.pinging && Date.now() - (NN.pingAt || 0) > 15e3) NN.pinging = false;
      if (lg && A.mq.api() && typeof NN.tok !== "string" && Date.now() - (NN.pingAt || 0) > 3e4 && !NN.pinging) mpPing();
    }, 1500);
  }

  // man/mentor/dieu-hanh/tieng.ts
  var mqAudio = () => {
    try {
      if (!S.mqAC) S.mqAC = new (window.AudioContext || window.webkitAudioContext)();
      if (S.mqAC.state === "suspended") S.mqAC.resume().catch(() => {
      });
    } catch (e) {
      S.mqAC = null;
    }
    return S.mqAC;
  };
  var mqTone = (c, f, at, len, vol) => {
    const o2 = c.createOscillator(), g = c.createGain();
    o2.type = "sine";
    o2.frequency.value = f;
    g.gain.setValueAtTime(1e-4, at);
    g.gain.exponentialRampToValueAtTime(vol, at + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, at + len);
    o2.connect(g);
    g.connect(c.destination);
    o2.start(at);
    o2.stop(at + len + 0.05);
  };
  var mqBeep = (ring) => {
    const c = mqAudio();
    if (!c || c.state !== "running") {
      if (S.mqSnd !== "block") {
        S.mqSnd = "block";
        setTimeout(K.rerender, 0);
      }
      return false;
    }
    const t = c.currentTime + 0.02;
    if (ring) [0, 0.45, 1.2, 1.65].forEach((d, i) => mqTone(c, i % 2 ? 660 : 880, t + d, 0.35, 0.18));
    else mqTone(c, 880, t, 0.35, 0.1);
    return true;
  };
  var MQ_CHIME = "assets/mentor/chuong.mp3";
  var mqClip = {};
  var mqVoiceFile = (m) => "assets/mentor/goi-" + (m && m.xung === "cô" ? "co" : "thay") + (m && m.voice === "nam" ? "-nam" : "") + ".mp3";
  var mqCallUrl = () => String(A.mq.cfg().callSound || "").trim() || mqVoiceFile(PORTAL ? S.ME : null);
  var mqLoad = (url) => {
    const c = mqAudio();
    if (!c) return Promise.reject(new Error("audio"));
    if (!mqClip[url])
      mqClip[url] = fetch(url).then((r) => {
        if (!r.ok) throw new Error("http");
        return r.arrayBuffer();
      }).then((a) => new Promise((ok, no) => c.decodeAudioData(a, ok, no))).catch((e) => {
        delete mqClip[url];
        throw e;
      });
    return mqClip[url];
  };
  var mqPlay = (url) => {
    const c = mqAudio();
    if (!c || c.state !== "running") {
      if (S.mqSnd !== "block") {
        S.mqSnd = "block";
        setTimeout(K.rerender, 0);
      }
      return false;
    }
    const T = S.mqTieng;
    mqLoad(url).then((b) => {
      if (T !== S.mqTieng) return;
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start();
      S.mqOn.push(s);
      s.onended = () => {
        S.mqOn = S.mqOn.filter((x) => x !== s);
      };
    }).catch(() => mqBeep(true));
    return true;
  };
  var mqHush = () => {
    S.mqTieng++;
    S.mqOn.splice(0).forEach((x) => {
      try {
        x.stop();
      } catch (e) {
      }
    });
  };
  var mqUnlock = () => {
    const c = mqAudio();
    mqLoad(mqCallUrl()).catch(() => {
    });
    mqLoad(MQ_CHIME).catch(() => {
    });
    if (c) {
      try {
        mqTone(c, 880, c.currentTime + 0.02, 0.2, 0.08);
      } catch (e) {
      }
    }
    setTimeout(() => {
      const v = S.mqAC && S.mqAC.state === "running" ? "ok" : "block";
      if (v !== S.mqSnd) {
        S.mqSnd = v;
        K.rerender();
      }
    }, 400);
  };
  var MQ_BOOT = Date.now();
  var mqAlert = (t, opt) => {
    let r = null;
    if (!(opt && opt.noCard))
      r = A.toast(t, {
        type: opt && opt.type || "info",
        long: !!(opt && opt.long),
        sticky: !!(opt && opt.sticky),
        action: opt && opt.action || void 0,
        fixed: true,
        key: opt && opt.key ? opt.key : opt && opt.tag ? "mq-" + opt.tag + "-" + t : void 0
      });
    mqBeep();
    if (document.hidden) {
      try {
        if (window.Notification && Notification.permission === "granted")
          new Notification("Điều hành buổi", { body: t, tag: opt && opt.tag || "mq", renotify: true });
      } catch (e) {
      }
      if (!S.mqFlashT) {
        S.mqTitle0 = document.title;
        let k = 0;
        S.mqFlashT = window.setInterval(() => {
          document.title = k++ % 2 ? S.mqTitle0 : "(!) " + t;
          if (!document.hidden) {
            clearInterval(S.mqFlashT);
            S.mqFlashT = 0;
            document.title = S.mqTitle0;
          }
        }, 1e3);
      }
    }
    return r;
  };
  function batDau4() {
    setInterval(() => {
      A.mq.tabSet("phong", S.mqZ.st ? "m" : "");
    }, 1e3);
    setInterval(() => {
      if (!S.mqRing || !document.querySelector(".mqc-bar")) {
        if (S.mqRing) S.mqRingOff = Date.now();
        S.mqRing = null;
        return;
      }
      if (A.mq.tabOther("phong")) {
        mqHush();
        return;
      }
      if (S.mqZ.st) {
        S.mqRingAt = Date.now() - 15e3;
        return;
      }
      if (Date.now() - S.mqRingAt >= 2e4) {
        S.mqRingAt = Date.now();
        mqPlay(S.mqRingN++ || A.mq.cfg().speak === false ? MQ_CHIME : mqCallUrl());
        if (document.hidden) {
          try {
            if (window.Notification && Notification.permission === "granted")
              new Notification("Điều hành buổi", { body: S.mqRing, tag: "ring", renotify: true });
          } catch (e) {
          }
        }
      }
    }, 1e3);
  }

  // man/mentor/dieu-hanh/ca-truc.ts
  function mqShKeep() {
    mqSS("keep", String(Date.now() + 30 * 6e4));
    S.mqShIdle = 0;
    S.mqIdleCd = 0;
  }
  var mqShut = (t) => {
    try {
      if (t && t.close) t.close();
    } catch (e) {
    }
    return null;
  };
  var MQK = (k) => "itts-mq-" + k + (PORTAL ? "-p" : "");
  function mqLS(k, v) {
    try {
      if (v === void 0) return JSON.parse(localStorage.getItem(k) || "null");
      if (v) localStorage.setItem(k, JSON.stringify(v));
      else localStorage.removeItem(k);
    } catch (e) {
    }
    return null;
  }
  function mqShiftSeen(room) {
    if (mqLS(MQK("autoend"))) mqLS(MQK("autoend"), null);
    const w = mqLS(MQK("was"));
    if (!w || Date.now() - w.at > 15e3) mqLS(MQK("was"), { room, at: Date.now(), by: A.mq.myName() });
  }
  function mqShiftMark(v) {
    mqLS(MQK("was"), null);
    mqLS(MQK("autoend"), v ? Object.assign({ by: A.mq.myName() }, v) : null);
  }
  function mqShiftClear() {
    mqLS(MQK("was"), null);
    mqLS(MQK("autoend"), null);
  }
  var mqOtOut = () => {
    if (!PORTAL || !S.ME) return false;
    const nA = A.mq.read(false).asks.filter((x) => x.status === "new").length;
    if (nA) {
      A.toast(`Đã hết ca. Còn ${nA} tin nhắn chờ trả lời, trả lời xong bạn nhớ Đăng xuất.`, { type: "info", long: true });
      return false;
    }
    localStorage.removeItem(A.mq.AKEY);
    mqDkClear();
    S.ME = null;
    S.MESTAT = null;
    S.MEISS = [];
    S.MEERR = "";
    if (S.mqByeN) {
      S.mqBye = Object.assign({ at: Date.now() }, S.mqByeN);
      S.mqByeN = null;
    } else A.toast(A.mq.tx("mpShiftOut"), "ok");
    K.render();
    return true;
  };
  var mqByeSum = () => {
    if (!PORTAL || !S.ME) return;
    const d = A.mq.read(false), id = S.mqHostRoom || A.mq.hb(), r = A.mq.rooms().find((x) => x.id === id), dk = A.dayKey(/* @__PURE__ */ new Date());
    const met = mpTurns().filter((e) => e.status === "done" && A.dayKey(new Date(e.endAt || e.at)) === dk).length + (d.list.some((e) => e.room === id && e.status === "in") ? 1 : 0), W0 = r ? d.list.filter((e) => e.status === "wait" && A.mq.fits(e, r) || e.room === id && ["in", "call"].includes(e.status)) : [], no = W0.filter((e) => A.mq.noQ(e.text)).length, other = A.mq.liveNow().some((x) => x !== id);
    S.mqByeN = {
      L: [met ? A.mq.tx("mByeMet", { n: met }) : A.mq.tx("mByeMet0")].concat(
        other ? W0.length ? [A.mq.tx("mByeKeep", { n: W0.length })] : [] : [W0.length - no ? A.mq.tx("mByeAsk", { n: W0.length - no }) : "", no ? A.mq.tx("mByeInv", { n: no }) : ""]
      ).filter(Boolean)
    };
  };
  var mqEndAsk = () => {
    const d = A.mq.read(false), id = S.mqHostRoom || A.mq.hb(), r = A.mq.rooms().find((x) => x.id === id);
    if (!r) return "";
    const W0 = d.list.filter((e) => e.status === "wait" && A.mq.fits(e, r)), n = W0.length, no = W0.filter((e) => A.mq.noQ(e.text)).length, cur = d.list.find((e) => e.room === id && ["in", "call"].includes(e.status)), other = A.mq.liveNow().filter((x) => x !== id).length;
    if (!n && !cur) return `<p>${esc(A.mq.tx("mEndAsk0"))}</p>`;
    return [
      cur ? A.mq.tx("mEndAskIn", { name: mqNm(cur.name) }) : "",
      n ? A.mq.tx("mEndAskN", { n }) : "",
      n || other ? A.mq.tx(other ? "mEndAskOther" : !no ? "mEndAskMsg" : no === n ? "mEndAskNo" : "mEndAskMix") : ""
    ].filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join("");
  };
  var mqEndTry = () => {
    const h = mqEndAsk();
    if (!h) return mqEndGo();
    A.dialog({ title: A.mq.tx("mEndAskT"), html: h, ok: esc(A.mq.tx("mEndBtn")), cancel: esc(A.mq.tx("mEndStay")), cls: "dlg-sm" }).then((ok) => {
      if (ok) mqEndGo();
    });
  };
  var mqEndGo = () => {
    const b = K.root.querySelector('[data-a="mqlive"]:not([data-on="1"])');
    if (b) {
      b.dataset.sure = "1";
      b.click();
    } else mqEndShift("");
  };
  var mqEndShift = (why) => {
    const lk = +(localStorage.getItem("itts-mq-ending") || 0);
    if (Date.now() - lk < 1e4) return;
    localStorage.setItem("itts-mq-ending", String(Date.now()));
    const b = K.root.querySelector('[data-a="mqlive"]:not([data-on="1"])');
    S.mqAutoWhy = why || "";
    if (b) return b.click();
    const w0 = S.mqAutoWhy;
    mqShiftMark(w0 ? { why: w0, at: Date.now() } : null);
    S.mqAutoWhy = "";
    if (S.mqZ.st === "on") {
      A.mq.zoom.leave();
      if (S.mqZ.el) S.mqZ.el.remove();
      S.mqZ = { st: "" };
    }
    mqByeSum();
    A.mq.setLive(S.mqHostRoom || A.mq.hb(), false).then((res) => {
      if (res.ok && w0) mqAlert(A.mq.tx("mAutoIdle", { time: A.mq.hm(Date.now()), who: A.mq.tx("mAutoYou") }), { long: true, key: "mq-autoend" });
      else
        A.toast(
          res.ok ? "Đã kết thúc ca: phòng tắt với học viên" : res.error || "Chưa gửi được lên máy chủ, thử lại",
          res.ok ? "ok" : { type: "err", long: true }
        );
      if (res.ok && mqOtOut()) return;
      K.rerender();
    });
  };
  var mqShiftEnd = (end) => {
    for (let i = 0; i < 12; i++) {
      let nx = 0;
      for (const g of [0, 5, 10, 15]) {
        const h2 = A.mq.hoursNow(end + g * 6e4);
        if (h2 && h2.end > end) {
          nx = h2.end;
          break;
        }
      }
      if (!nx) break;
      end = nx;
    }
    return end;
  };
  var mqMin = (v, d) => v == null || v === "" || isNaN(+v) ? d : Math.max(0, +v);
  var mqShSay = (t, act) => {
    S.mqShT = mqShut(S.mqShT);
    if (K.route === "mentorq") mqAlert(t, { noCard: true });
    else S.mqShT = mqAlert(t, { sticky: true, key: "mq-shift", action: act });
  };
  var mqShSet = (st) => {
    const sg = JSON.stringify(st);
    S.mqShSt = st;
    if (sg === S.mqShSig || K.route !== "mentorq") {
      if (K.route !== "mentorq") S.mqShSig = "";
      return;
    }
    if (document.querySelector(".dlg-back") || document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName)) return;
    S.mqShSig = sg;
    K.rerender();
  };
  function mqGoLive(b) {
    if (!A.mq.hoursNow()) mqSS("hend", "");
    const nm = PORTAL ? S.ME && S.ME.name : (document.getElementById("mq-by") || {}).value, v = String(nm || "").trim();
    if (!v) {
      A.toast("Nhập tên học viên thấy trước, vd. Thầy Danh", "warn");
      const f = document.getElementById("mq-by");
      if (f) f.focus();
      return;
    }
    localStorage.setItem(A.mq.BYK, v.slice(0, 60));
    try {
      if (window.Notification && Notification.permission === "default") Notification.requestPermission();
    } catch (e) {
    }
    mqUnlock();
    if (b) {
      b.disabled = true;
      b.dataset.tat = "1";
    }
    A.mq.setLive("auto", true).then((res) => {
      if (!res.ok) {
        A.toast(/đều đã có Mentor/.test(res.error || "") ? A.mq.tx("mpFullShort") : res.error || "Chưa gửi được lên máy chủ, thử lại", {
          type: /đều đã có Mentor/.test(res.error || "") ? "warn" : "err",
          long: true
        });
        return K.rerender();
      }
      mqShiftMark(null);
      S.mqHostRoom = res.room;
      S.mqInSeen = null;
      const rr = A.mq.rooms().find((x) => x.id === res.room);
      A.toast("Bạn đang trực " + (rr ? A.mq.roomLabel(rr) : res.room) + ". Học viên vào hàng được rồi", "ok");
      K.rerender();
      if (A.mq.api()) A.mq.devCheck().then(() => K.rerender());
    });
  }
  function batDau5() {
    setInterval(() => {
      if (!A.mq) return;
      if (!S.mqHbBoot && (!A.mq.api() || A.mq.srv() === "ok") && (!PORTAL || S.ME)) {
        S.mqHbBoot = true;
        if (!A.mq.hb()) {
          const r0 = A.mq.rooms().find((x) => {
            const L = A.mq.liveBy(x.id);
            return L && L.mine;
          });
          if (r0) A.mq.hbSet(r0.id);
        }
      }
      if (K.route === "mentorq") S.mqShT = mqShut(S.mqShT);
      if (!A.mq.hb()) {
        S.mqShT = mqShut(S.mqShT);
        S.mqShIdle = 0;
        S.mqIdleCd = 0;
        S.mqEndK = "";
        mqShSet(null);
        return;
      }
      const C = A.mq.cfg(), now = Date.now(), H = A.mq.hoursNow(now), d = A.mq.read(false), room = A.mq.hb();
      mqShiftSeen(room);
      const waitN = d.list.filter((e) => e.status === "wait" && (!e.want || e.want === room || !A.mq.liveOn(e.want))).length;
      const inTurn = d.list.some((e) => e.room === room && ["call", "in"].includes(e.status)), busy = inTurn || waitN > 0;
      const W = (n) => n ? A.mq.tx("mEndWait", { n }) : "";
      const endAct = { label: A.mq.tx("mEndBtn"), fn: () => mqEndTry() };
      if (H) {
        const end = mqShiftEnd(H.end), wm = mqMin(C.endWarnMins, 10), cut = end - Math.max(0, C.lastMins == null ? +C.turnMins || 5 : +C.lastMins) * 6e4;
        mqSS("hend", String(end));
        S.mqShIdle = 0;
        S.mqEndK = "";
        if (!(wm && end - now <= wm * 6e4 && end > now)) return mqShSet(null);
        const o2 = { n: Math.max(1, Math.ceil((end - now) / 6e4)), time: A.mq.hm(end), cut: A.mq.hm(cut), wait: W(waitN) }, txt2 = A.mq.tx(cut > now ? "mEndSoon" : "mEndSoonX", o2);
        if (mqSS("end10") !== String(end)) {
          mqSS("end10", String(end));
          mqShSay(txt2);
        }
        return mqShSet({ k: "soon", txt: txt2, tone: "wait" });
      }
      const hend = +mqSS("hend");
      if (!hend || now < hend || now - hend > 6 * 36e5) return mqShSet(null);
      const im = mqMin(C.idleEndMins, 5), CD = 60;
      const kind = inTurn ? "mEndInTurn" : waitN ? "mEndNow" : im ? "mEndEmpty" : "mEndEmpty0", txt = A.mq.tx(kind, { time: A.mq.hm(hend), n: waitN, m: im });
      if (S.mqEndK !== kind) {
        S.mqEndK = kind;
        mqShSay(txt, inTurn ? void 0 : endAct);
      }
      if (busy || !im || now < (+mqSS("keep") || 0)) {
        S.mqShIdle = 0;
        S.mqIdleCd = 0;
        return mqShSet({ k: kind, txt, tone: "amb" });
      }
      if (!S.mqShIdle) S.mqShIdle = now;
      if (!S.mqIdleCd && now - S.mqShIdle >= im * 6e4) {
        S.mqIdleCd = now + CD * 1e3;
        mqShSay(A.mq.tx("mIdleEnd", { s: CD }), { label: A.mq.tx("mIdleKeep"), fn: mqShKeep });
      }
      if (S.mqIdleCd && now >= S.mqIdleCd) {
        S.mqIdleCd = 0;
        S.mqShIdle = 0;
        S.mqShT = mqShut(S.mqShT);
        mqShSet(null);
        return mqEndShift("idle");
      }
      mqShSet(S.mqIdleCd ? { k: "idle", cd: S.mqIdleCd, keep: true, end: true, tone: "amb" } : { k: kind, txt, tone: "amb" });
    }, 1e3);
  }

  // man/mentor/dieu-hanh/doi-ngu.ts
  var TEAMDEMO0 = { tok: "mentor-12345", id: "" };
  var mtTokErr = () => S.TEAMDEMO.tok && S.TEAMDEMO.tok.length < 8 ? "Mã cần ít nhất 8 ký tự." : "";
  var teamLive = () => A.mq && A.mq.api() && A.mq.srv() === "ok" && !!localStorage.getItem(A.mq.AKEY);
  var teamSeed = (L) => {
    if (!Array.isArray(L) || L.length) return L;
    const mau = (A.MENTOR_ROOM || {}).team || [];
    if (!mau.length) return L;
    S.teamDirty = true;
    return mau.map((m, i) => ({ id: "m" + Date.now().toString(36) + i, name: m.name, on: true, rooms: [], shifts: [], hasCode: false }));
  };
  var teamLoad = (force, soft) => {
    if (!A.mq) return;
    if (!teamLive()) {
      if (!S.TEAM) {
        S.teamSrc = "demo";
        S.TEAM = teamSeed(K.readJSON("itts-mq-team", []));
        S.TEAMISS = K.readJSON("itts-mp-issues", []);
        K.navRedraw();
      }
      return;
    }
    if (S.teamSrc === "demo") {
      S.TEAM = null;
      S.teamDirty = false;
      S.teamCodes = {};
      S.teamSrc = "";
    }
    if (S.teamBusy || !force && S.TEAM && Date.now() - S.teamAt < 12e4) return;
    S.teamBusy = true;
    A.mq.send("team").then((r) => {
      S.teamBusy = false;
      S.teamAt = Date.now();
      if (r && r.ok && r.team) {
        if (!S.teamDirty) {
          S.teamSrc = "srv";
          S.TEAM = teamSeed(r.team);
          if (r.demo) S.TEAMDEMO = { tok: String(r.demo.tok || ""), id: String(r.demo.id || "") };
        }
        S.TEAMISS = r.issues || [];
      }
      K.navRedraw();
      if (soft && (K.route !== "mtiss" && K.route !== "dash" || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "") || document.querySelector(".dlg-back")))
        return;
      if (K.route === "mteam" || K.route === "mentorq" || K.route === "mtiss" || K.route === "dash" || K.route === "moban") K.rerender();
    });
  };
  var teamSave = () => {
    if (mtTokErr()) {
      A.toast(mtTokErr(), "warn");
      const i = K.root.querySelector(".mt-tok");
      if (i) i.focus();
      return Promise.resolve(false);
    }
    if (!teamLive()) {
      S.TEAM.forEach((m) => {
        if (S.teamCodes[m.id]) m.hasCode = true;
      });
      localStorage.setItem("itts-mq-team", JSON.stringify(S.TEAM));
      localStorage.setItem("itts-mq-demo", JSON.stringify(S.TEAMDEMO));
      S.teamDirty = false;
      S.demoDirty = false;
      S.teamCodes = {};
      A.toast("Đã lưu trên máy này (bản demo)");
      return Promise.resolve(true);
    }
    const codes = S.teamCodes;
    return A.mq.send(
      "teamset",
      Object.assign(
        {
          team: JSON.stringify(
            S.TEAM.map((m) => ({ id: m.id, name: m.name, on: m.on, k: m.k || 0, xung: m.xung || "thầy", voice: m.voice || "nu", rooms: [], shifts: [] }))
          ),
          codes: JSON.stringify(codes)
        },
        S.demoDirty ? { demo: JSON.stringify(S.TEAMDEMO) } : {}
      )
    ).then((r) => {
      if (r && r.ok && r.team) {
        S.TEAM = r.team;
        S.demoDirty = false;
        if (r.demo) S.TEAMDEMO = { tok: String(r.demo.tok || ""), id: String(r.demo.id || "") };
        S.TEAMISS = r.issues || S.TEAMISS;
        S.teamDirty = false;
        S.teamCodes = {};
        K.log("Tài khoản Mentor: lưu danh sách Mentor");
        A.toast("Đã lưu danh sách Mentor");
        K.rerender();
        return true;
      }
      A.toast(r && r.error || "Chưa lưu được, thử lại");
      return false;
    });
  };
  var newCode = () => {
    const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", b = new Uint8Array(12);
    crypto.getRandomValues(b);
    const s = [...b].map((x) => a[x % a.length]).join("");
    return "MT-" + s.slice(0, 4) + "-" + s.slice(4, 8) + "-" + s.slice(8);
  };
  var portalUrl = () => A.mq.cfg().portalUrl || (A.loc.clean ? A.loc.root + "mentor/" : location.href.replace(/[^/]*([?#].*)?$/, "") + "mentor.html");
  function batDau6() {
    S.TEAMDEMO = Object.assign({}, TEAMDEMO0, K.readJSON("itts-mq-demo", null) || {});
    setInterval(() => {
      if (!PORTAL && A.mq && K.route === "mteam" && S.teamSrc === "demo" && teamLive()) K.rerender();
    }, 1500);
  }

  // man/mentor/dieu-hanh/bam.ts
  function bam(a, b) {
    const zNm = () => {
      if (b.dataset.name) return mqNm(b.dataset.name);
      const u = A.mq.zoom.people().find((x) => String(x.id) === String(b.dataset.uid));
      return u ? mqNm(u.name) : "";
    };
    if (a === "mqzadmit" && b.dataset.odd) {
      A.dialog({
        title: "Cho " + esc(mqNm(b.dataset.name) || "người này") + " vào phòng?",
        html: '<p class="qtr-mute">Người này không có trong hàng chờ (tên không có mã lượt). Chỉ cho vào khi bạn chắc là học viên đang tới lượt.</p>',
        ok: "Cho vào",
        cancel: "Hủy",
        cls: "dlg-sm"
      }).then((ok) => {
        if (ok)
          A.mq.zoom.admit(+b.dataset.uid).then(() => {
            A.toast(A.mq.tx("zAdmitted", { name: zNm() }), "ok");
            setTimeout(K.rerender, 600);
          }).catch(() => A.toast("Chưa cho vào được", "err"));
      });
      return;
    }
    if (a === "mqzadmit") {
      A.mq.zoom.admit(+b.dataset.uid).then(() => {
        A.toast(A.mq.tx("zAdmitted", { name: zNm() }), "ok");
        setTimeout(K.rerender, 600);
      }).catch(() => A.toast("Chưa cho vào được", "err"));
      return;
    }
    if (a === "mqzmute") {
      A.mq.zoom.mute(+b.dataset.uid).then(() => {
        A.toast(A.mq.tx("zMuted", { name: zNm() }), "ok");
        setTimeout(K.rerender, 600);
      }).catch(() => A.toast("Chưa tắt được mic", "err"));
      return;
    }
    if (a === "mqzmuteall") {
      A.mq.zoom.muteAll().then(() => {
        A.toast(A.mq.tx("zMutedAll"), "ok");
        setTimeout(K.rerender, 600);
      }).catch(() => A.toast("Chưa tắt được mic", "err"));
      return;
    }
    if (a === "mqzexpel") {
      A.dialog({
        title: "Mời " + esc(mqNm(b.dataset.name) || "người này") + " ra khỏi cuộc họp?",
        html: '<p class="qtr-mute">Người này rời phòng ngay. Muốn kết thúc lượt trong hàng chờ thì bấm Xong lượt ở thẻ phòng.</p>',
        ok: "Mời ra",
        cancel: "Hủy",
        cls: "dlg-sm"
      }).then((ok) => {
        if (ok)
          A.mq.zoom.expel(+b.dataset.uid).then(() => {
            A.toast(A.mq.tx("zExpelled", { name: zNm() }), "ok");
            setTimeout(K.rerender, 600);
          }).catch(() => A.toast("Chưa mời ra được", "err"));
      });
      return;
    }
    if (a === "mqzleave") {
      A.mq.zoom.leave();
      if (S.mqZ.el) S.mqZ.el.remove();
      S.mqZ = { st: "" };
      return K.rerender();
    }
    if (a === "mpbye") {
      S.mqBye = null;
      K.render();
      const i = K.root.querySelector("#mp-code");
      if (i) i.focus();
      return;
    }
    if (a === "mqshend") return mqEndTry();
    if (a === "mqshkeep") {
      mqShKeep();
      mqShSet(null);
      A.toast(A.mq.tx("mKeepDone"), "ok");
      return;
    }
    if (a === "mqlive") {
      if (b.dataset.on !== "1" && !S.mqAutoWhy && !b.dataset.sure && mqEndAsk()) return mqEndTry();
      const on = b.dataset.on === "1", room = S.mqHostRoom, nm = PORTAL ? S.ME && S.ME.name : (document.getElementById("mq-by") || {}).value;
      if (on) {
        const v = String(nm || "").trim();
        if (!v) {
          A.toast("Nhập tên hiển thị của bạn trước, vd. Thầy Danh", "warn");
          const f = document.getElementById("mq-by");
          if (f) f.focus();
          return;
        }
        localStorage.setItem(A.mq.BYK, v.slice(0, 60));
      }
      const why = on ? "" : S.mqAutoWhy;
      if (!on) mqShiftMark(why ? { why, at: Date.now() } : null);
      S.mqAutoWhy = "";
      if (!on) {
        if (S.mqZ.st === "on") {
          A.mq.zoom.leave();
          if (S.mqZ.el) S.mqZ.el.remove();
          S.mqZ = { st: "" };
        }
      }
      if (!on) mqByeSum();
      A.mq.setLive(room, on).then((res) => {
        if (res.ok && why)
          mqAlert(A.mq.tx("mAutoIdle", { time: A.mq.hm(Date.now()), who: A.mq.tx("mAutoYou") }), {
            long: true,
            key: "mq-autoend"
          });
        else
          A.toast(
            res.ok ? on ? "Đã vào trực: phòng mở với học viên" : "Đã kết thúc ca: phòng tắt với học viên" : res.error || "Chưa gửi được lên máy chủ, thử lại",
            res.ok ? "ok" : { type: "err", long: true }
          );
        if (res.ok && !on && mqOtOut()) return;
        K.rerender();
      });
      return;
    }
    if (a === "mqzopen") {
      mqHush();
      mqUnlock();
      mqZOpen(false);
      return;
    }
    if (a === "mqsnd") {
      mqUnlock();
      setTimeout(() => {
        if (S.mqSnd === "ok") {
          A.toast("Đã bật âm thanh. App sẽ đổ chuông khi có học viên");
          mqPlay(MQ_CHIME);
        } else A.toast("Trình duyệt vẫn chặn tiếng. Bấm biểu tượng cạnh địa chỉ trang, cho phép Âm thanh rồi thử lại");
      }, 600);
      return;
    }
    if (a === "mqgo") {
      mqGoLive(b);
      return;
    }
    if (a === "mpgo") {
      A.loc.hash = b.getAttribute("href").split("#").pop();
      mqGoLive(null);
      return;
    }
    if (a === "mqkick") {
      const room = b.dataset.room, by = b.dataset.by || "Mentor", rr = A.mq.rooms().find((x) => x.id === room);
      A.dialog({
        title: "Mời " + esc(by) + " ra và khóa tài khoản?",
        html: `<p class="qtr-mute">${esc(by)} rời ${esc(rr ? A.mq.roomLabel(rr) : room)} ngay và không vào trực lại được. Học viên đang gặp về lại đầu hàng chờ, giữ nguyên thời gian còn lại.</p><p class="qtr-mute">Mã đăng nhập của ${esc(by)} hết vào được ngay, Cổng Mentor của người này tự đăng xuất. Nếu người này đang vào bằng mã dùng thử thì mã dùng thử cũng bị tắt. Mở lại sau: thẻ Tài khoản, bật Đang dùng cho ${esc(by)}; nghi lộ mã thì tạo mã mới.</p>`,
        ok: "Mời ra và khóa",
        cancel: "Thôi",
        cls: "dlg-sm"
      }).then((ok) => {
        if (!ok) return;
        A.mq.kick(room).then((res) => {
          if (!res || res.ok === false) {
            A.toast(res && res.error || "Chưa gửi được lên máy chủ, thử lại", "err");
            return;
          }
          if (res.demo) {
            teamLoad();
            const m = (S.TEAM || []).find((x) => x.name === by);
            if (m) {
              m.on = false;
              localStorage.setItem("itts-mq-team", JSON.stringify(S.TEAM));
            }
          } else teamLoad(true);
          S.mqKicked = { by, at: Date.now() };
          K.log("Mentor: mời " + by + " ra khỏi " + (rr ? A.mq.roomLabel(rr) : room) + " và khóa tài khoản");
          if (!res.demo && !res.locked) S.mqKicked = null;
          A.toast(
            res.demo || res.locked ? "Đã mời " + by + " ra và khóa tài khoản" : res.byKey ? "Đã đóng phòng. Người này vào bằng mật khẩu máy chủ nên không khóa được; muốn chặn thì nhờ người phụ trách kỹ thuật đổi mật khẩu đó" : "Đã đóng phòng. " + by + " không có trong danh sách Tài khoản nên chưa khóa được"
          );
          K.rerender();
        });
      });
      return;
    }
    if (a === "mqzok") {
      const u = b.dataset.uid, c0 = A.mq.read(false).list.find((e) => e.room === S.mqHostRoom && ["in", "call"].includes(e.status));
      if (c0) {
        S.mqOkU[u] = c0.id;
        try {
          sessionStorage.setItem("itts-mq-oku", JSON.stringify(S.mqOkU));
        } catch (e) {
        }
      }
      S.mqOddT[u + "x"] = 1;
      A.toast("Đã đánh dấu là học viên, app không mời ra");
      return K.rerender();
    }
    if (a === "mqnext") {
      const e = A.mq.callNext(b.dataset.room);
      if (e) A.toast(A.mq.tx("tInvited", { next: mqNm(e.name) }), "ok");
      return K.rerender();
    }
    if (a === "mqto") {
      const e = A.mq.callTo(b.dataset.id, b.dataset.room);
      if (e) A.toast(A.mq.tx("tInvited", { next: mqNm(e.name) }), "ok");
      return K.rerender();
    }
    if (a === "mqdone") {
      const xs = A.mq.read(false).list.find((e) => e.room === b.dataset.room && e.status === "in");
      if (xs && mqND[xs.id] && mqND[xs.id].dirty) mqNoteSave(xs, false);
    }
    if (a === "mqdone") {
      if (S.mqZ.st === "on" && S.mqZ.host) {
        const x0 = A.mq.read(false).list.find((e2) => e2.room === b.dataset.room && e2.status === "in"), fx = (L) => x0.zc && A.mq.zoom.byCode(x0.zc, L) || A.mq.zoom.match(x0.name, L), u0 = x0 ? fx(A.mq.zoom.people()) : null;
        if (u0) {
          const uid0 = u0.id;
          setTimeout(() => {
            const u1 = A.mq.zoom.people().find((u) => u.id === uid0), c1 = A.mq.read(false).list.find((x) => x.room === b.dataset.room && ["in", "call"].includes(x.status));
            if (u1 && !(c1 && (c1.zc && A.mq.zoom.byCode(c1.zc, [u1]) || S.mqOkU[u1.id] === c1.id))) A.mq.zoom.expel(u1.id).catch(() => {
            });
          }, 3e4);
        }
      }
      const xd = A.mq.read(false).list.find((x) => x.room === b.dataset.room && x.status === "in");
      const e = A.mq.finishRoom(b.dataset.room, !!b.dataset.next, !!b.dataset.brk, !!(xd && S.mqCurId === xd.id && S.mqCurSt === "left"));
      if (!b.dataset.brk && (xd || b.dataset.next && e && e.name))
        A.toast(
          A.mq.tx(b.dataset.next && e && e.name ? xd ? "tDoneNext" : "tInvited" : "tDone", {
            name: xd ? mqNm(xd.name) : "",
            next: e && e.name ? mqNm(e.name) : ""
          }),
          "ok"
        );
      if (b.dataset.brk) A.toast(A.mq.tx("tBreak", { s: Math.round(A.mq.breakMs() / 1e3) }), "info");
      return K.rerender();
    }
    if (a === "mqgwait") {
      S.mqGoneWait = mqSS("gwait", b.dataset.id || "");
      return K.rerender();
    }
    if (a === "mqgend") {
      const x1 = A.mq.read(false).list.find((z) => z.id === b.dataset.id && z.status === "in");
      if (x1) {
        if (mqND[x1.id] && mqND[x1.id].dirty) mqNoteSave(x1, false);
        A.mq.finishRoom(b.dataset.room, false, false, true);
        A.toast(A.mq.tx("tDone", { name: mqNm(x1.name) }), "ok");
      }
      S.mqGoneWait = mqSS("gwait", "");
      return K.rerender();
    }
    if (a === "mqskip") {
      const id = b.dataset.id, d0 = A.mq.read(false), x = d0.list.find((e) => e.id === id);
      A.mq.remove(id);
      if (x) A.mq.callNext(x.room);
      return K.rerender();
    }
    if (a === "mqrm") {
      A.dialog({
        title: "Bỏ học viên khỏi hàng chờ?",
        html: '<p class="muted">Học viên thấy thông báo lượt đã bị bỏ và có thể xếp hàng lại.</p>',
        ok: "Bỏ khỏi hàng",
        cancel: "Hủy",
        cls: "dlg-sm"
      }).then((ok) => {
        if (ok) {
          A.mq.remove(b.dataset.id);
          K.rerender();
        }
      });
      return;
    }
    if (a === "mqaf") {
      S.mqAsk = b.dataset.f;
      return K.rerender();
    }
    if (a === "mqsel") {
      const nid = (K.root.querySelector(".mqs-note") || {}).dataset, d0 = A.mq.read(false), e0 = nid && d0.list.concat(d0.hist).find((z) => z.id === nid.mqnid);
      const saved = !!(e0 && mqND[e0.id] && mqND[e0.id].dirty && mqNoteSave(e0, false));
      const rid = b.dataset.id || "", inList = b.classList.contains("mqs-trow");
      const anc = () => K.root.querySelector(inList ? ".mqs-today" : ".mqh-z"), a0 = anc(), y0 = a0 ? a0.getBoundingClientRect().top : 0, ls0 = inList && a0 ? a0.scrollTop : 0;
      try {
        localStorage.setItem("itts-mq-thint", "1");
      } catch (er) {
      }
      const same = rid === S.mqSel;
      S.mqSel = rid;
      K.rerender();
      const a1 = anc();
      if (a0 && a1) {
        if (inList) a1.scrollTop = ls0;
        let sc = a1.parentElement;
        while (sc && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement;
        (sc || document.scrollingElement).scrollTop += a1.getBoundingClientRect().top - y0;
      }
      const sel = rid && A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === rid), selN = mqNm(sel ? sel.name : (K.root.querySelector(".mqs-trow.on b") || {}).textContent);
      if (saved) A.toast(A.mq.tx("hSavedSee", { name: mqNm(e0.name), to: selN }), "ok");
      else if (inList && !same) A.toast(A.mq.tx("hSeeBelow", { name: selN }), "info");
      const st = inList && !same && K.root.querySelector(".mqs-st"), row = st && K.root.querySelector(".mqs-trow.on");
      if (st && st.getBoundingClientRect().top > innerHeight - 80)
        st.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      if (st && st.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const tint = row && getComputedStyle(row).getPropertyValue("--vt").trim() || "#E8F1FD";
        try {
          st.animate([{ backgroundColor: tint }, { backgroundColor: getComputedStyle(st).backgroundColor }], { duration: 1400, easing: "ease-out" });
        } catch (er) {
        }
      }
      return;
    }
    if (a === "mqqopen") {
      S.mqQOpen = !S.mqQOpen;
      return K.rerender();
    }
    if (a === "mqasks") {
      const t = document.querySelector('[data-tour-at="mq-asks"]');
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (a === "mqntab") {
      S.mqNTab = b.dataset.t;
      return K.rerender();
    }
    if (a === "mqpause") {
      const on = b.dataset.on === "1";
      if (!on) S.mqPzManual = true;
      b.disabled = true;
      b.dataset.tat = "1";
      A.mq.setPause(b.dataset.room, on).then((res) => {
        A.toast(
          res.ok ? A.mq.tx(on ? "tBreak" : "tResume", { s: Math.round(A.mq.breakMs() / 1e3) }) : res.error || "Chưa gửi được, thử lại",
          res.ok ? "info" : "err"
        );
        K.rerender();
      });
      return;
    }
    if (a === "mqdev") {
      b.disabled = true;
      b.dataset.tat = "1";
      A.mq.devCheck().then(() => K.rerender());
      return;
    }
    if (a === "mtvoice") {
      const m = S.TEAM && S.TEAM[+b.dataset.i];
      if (m) {
        try {
          new Audio(mqVoiceFile(m)).play().catch(() => {
          });
        } catch (e) {
        }
      }
      return;
    }
    if (a === "mqnoti") {
      b.disabled = true;
      b.dataset.tat = "1";
      A.mq.devNoti().then(() => K.rerender());
      return;
    }
    if (a === "mpsdt") {
      const NV = A.nvQt;
      NV.mpSdt = !NV.mpSdt;
      S.MEERR = "";
      K.render();
      const i = K.root.querySelector(NV.mpSdt ? "#mp-sdt" : "#mp-code");
      if (i) i.focus();
      return;
    }
    if (a === "mptokfill") {
      const i = K.root.querySelector("#mp-code");
      if (i) {
        i.value = mpTok();
        i.focus();
      }
      return;
    }
    if (a === "mplogout") {
      if (A.mq.hb()) {
        A.toast("Bạn đang trực. Kết thúc ca rồi mới đăng xuất được.", {
          type: "warn",
          action: {
            label: "Tới nút Kết thúc ca",
            fn: () => {
              A.loc.hash = K.secHref("mentorq");
            }
          }
        });
        return;
      }
      mqShiftClear();
      localStorage.removeItem(A.mq.AKEY);
      mqDkClear();
      S.ME = null;
      S.MESTAT = null;
      S.MEISS = [];
      return K.render();
    }
    if (a === "mpedit") {
      S.mpEdit = S.mpEdit === b.dataset.id ? "" : b.dataset.id;
      return K.rerender();
    }
    if (a === "mpkind") {
      S.mpKind = b.dataset.k;
      return K.rerender();
    }
    if (a === "mpissue") {
      const text = String((K.root.querySelector("#mp-itext") || {}).value || "").trim(), room = (K.root.querySelector("#mp-iroom") || {}).value || "";
      if (text.length < 5) {
        A.toast("Ghi rõ chuyện gì xảy ra giúp quản trị nhé");
        return;
      }
      if (S.ME && S.ME.demo) {
        const L = K.readJSON("itts-mp-issues", []);
        L.push({ id: "i" + Date.now().toString(36), at: Date.now(), by: S.ME.name, tid: "demo", room, kind: S.mpKind, text, st: "new" });
        localStorage.setItem("itts-mp-issues", JSON.stringify(L.slice(-60)));
        A.toast("Đã gửi cho quản trị (bản demo)");
        return K.rerender();
      }
      b.disabled = true;
      b.dataset.tat = "1";
      A.mq.send("issue", { kind: S.mpKind, room, text }).then((r) => {
        if (r && r.ok) {
          A.toast("Đã gửi cho quản trị");
          mpLoad(true);
        } else {
          b.disabled = false;
          A.toast(r && r.error || "Chưa gửi được, thử lại", "err");
        }
      });
      return;
    }
    if (/^mt(add|del|code|room|shadd|shdel|save|copy|issdone)$/.test(a)) {
      if (a === "mtcopy") {
        (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.v) : Promise.reject()).then(
          () => A.toast("Đã chép"),
          () => A.toast("Chép không được, bôi đen để chép")
        );
        return;
      }
      if (a === "mtissdone") {
        const id = b.dataset.id, undo = !!b.dataset.undo, by0 = localStorage.getItem("itts-adm-ten") || "";
        if (!undo && !by0 && !b.dataset.sure && A.ordAdmin) {
          A.ordAdmin.askMe("Đã xử lý sự cố này?", "Sự cố chuyển xuống mục Sự cố đã xử lý, kèm giờ và tên bạn.", "Đã xử lý").then((ok) => {
            if (ok) {
              b.dataset.sure = "1";
              b.click();
            }
          });
          return;
        }
        if (!teamLive()) {
          S.TEAMISS.forEach((x) => {
            if (x.id === id) {
              x.st = undo ? "new" : "done";
              x.doneBy = by0 || "Quản trị";
              x.doneAt = Date.now();
            }
          });
          localStorage.setItem("itts-mp-issues", JSON.stringify(S.TEAMISS));
          K.navRedraw();
          return K.rerender();
        }
        A.mq.send("issuedone", Object.assign({ id, by: by0 || "Quản trị" }, undo ? { undo: "1" } : {})).then((r) => {
          if (r && r.ok) {
            K.log(undo ? "Mở lại sự cố Mentor báo" : "Đánh dấu đã xử lý sự cố Mentor báo");
            A.toast(undo ? "Đã mở lại sự cố" : "Đã xử lý. Xem lại ở mục Sự cố đã xử lý", "ok");
            teamLoad(true);
          } else A.toast(r && r.error || "Chưa lưu được");
        });
        return;
      }
      if (!S.TEAM) return;
      const i = +b.dataset.i, m = S.TEAM[i];
      if (a === "mtadd") {
        S.TEAM.push({ id: "m" + Date.now().toString(36), name: "", on: true, rooms: [], shifts: [], hasCode: false });
        S.teamDirty = true;
        K.rerender();
        const ins = K.root.querySelectorAll(".mt-name");
        if (ins.length) ins[ins.length - 1].focus();
        return;
      }
      if (a === "mtsave") {
        if (S.TEAM.some((x) => !String(x.name || "").trim())) {
          A.toast("Nhập tên cho mọi Mentor trước khi lưu");
          return;
        }
        teamSave();
        return;
      }
      if (!m) return;
      if (a === "mtdel") {
        A.dialog({
          title: "Xóa Mentor " + esc(m.name || "") + "?",
          html: '<p class="qtr-mute">Mã đăng nhập của Mentor này hết dùng ngay sau khi Lưu. Lịch sử lượt và ghi chú vẫn giữ.</p>',
          ok: "Xóa",
          cancel: "Hủy",
          cls: "dlg-sm"
        }).then((ok) => {
          if (ok) {
            S.TEAM.splice(i, 1);
            delete S.teamCodes[m.id];
            S.teamDirty = true;
            K.rerender();
          }
        });
        return;
      }
      if (a === "mtcode") {
        if (!String(m.name || "").trim()) {
          A.toast("Nhập tên Mentor trước");
          return;
        }
        const c = newCode();
        S.teamCodes[m.id] = c;
        S.teamDirty = true;
        teamSave().then((ok) => {
          if (!ok) return;
          const msg = "Cổng Mentor: " + portalUrl() + "\nMã đăng nhập: " + c;
          A.dialog({
            title: "Mã đăng nhập của " + esc(m.name),
            html: `<p class="qtr-mute">Bạn gửi riêng cho ${esc(m.name)} qua Zalo hoặc email. Mã chỉ hiện một lần, nếu quên thì bạn tạo mã mới.</p><pre class="mt-code">${esc(msg)}</pre>`,
            ok: "Chép và đóng",
            cancel: "Đóng",
            cls: "dlg-sm"
          }).then((cp) => {
            if (cp && navigator.clipboard) navigator.clipboard.writeText(msg).then(() => A.toast("Đã chép mã và link"));
          });
        });
        return;
      }
    }
    if (a === "mqping") {
      A.mq.send("ping").then((r) => {
        A.toast(
          !r || !("zoom" in r) ? 'Máy chủ chưa trả lời như máy chủ Hỏi Mentor. Kiểm tra địa chỉ /exec, quyền truy cập "Bất kỳ ai", file mentor.gs và đã triển khai Phiên bản mới chưa' : "Máy chủ trả lời. Zoom: " + (r.zoom ? "đã có khóa" : "chưa có khóa") + " · Mật khẩu máy chủ: " + (r.key ? "đã đặt" : "chưa đặt") + (r.rooms ? " · Phòng Zoom: " + Object.keys(r.rooms).length : "")
        );
        K.rerender();
      });
      return;
    }
    if (a === "mqhw" || a === "mqhwx") {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === id);
      if (!e) return;
      const D = mqDraft(e);
      if (a === "mqhwx") {
        D.hw = null;
        D.hwEdit = false;
        if (e.hw) {
          mqNoteSave(e, false);
          A.toast("Đã bỏ bài luyện");
        }
        K.rerender();
        return;
      } else {
        const W = mqWeakest(e.prof), t = b.dataset.t || W && W[0] || Object.keys(MQT())[0], w = ((e.prof || {}).wt || []).find((x) => x[0] === t), due = A.dayKey(new Date(Date.now() + 3 * 864e5));
        D.hw = Object.assign({ n: Math.min(10, mqTypeAvail(t) || 10), due, msg: "" }, D.hw || {}, {
          t,
          b: w && w[3] && w[2] ? Math.round(w[1] / w[2] * 100) : null
        });
      }
      D.dirty = true;
      D.hwEdit = true;
      K.rerender();
      return;
    }
    if (a === "mqhwgo" || a === "mqhwedit") {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === id);
      if (!e) return;
      const D = mqDraft(e);
      if (a === "mqhwedit") {
        D.hwEdit = true;
        K.rerender();
        return;
      }
      if (b.dataset.t) {
        const t = b.dataset.t, w = ((e.prof || {}).wt || []).find((x) => x[0] === t);
        D.hw = {
          t,
          n: Math.min(10, mqTypeAvail(t) || 10),
          due: A.dayKey(new Date(Date.now() + 3 * 864e5)),
          msg: "",
          b: w && w[3] && w[2] ? Math.round(w[1] / w[2] * 100) : null
        };
      }
      if (!D.hw) return;
      D.hwEdit = false;
      if (mqNoteSave(e, false)) A.toast("Đã giao " + +D.hw.n + " câu " + ((MQT()[D.hw.t] || {}).name || D.hw.t) + ". Học viên thấy ngay trong app");
      K.rerender();
      return;
    }
    if (/^mqn(rate|tag|doc|docrm|save)$/.test(a)) setTimeout(mqNdKeep, 0);
    if (/^mqn(rate|tag|doc|docrm|save)$/.test(a)) {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === id);
      if (!e) return;
      const D = mqDraft(e);
      if (a === "mqnrate") {
        D.rate = D.rate === +b.dataset.n ? 0 : +b.dataset.n;
        D.dirty = true;
      }
      if (a === "mqntag") {
        const g = b.dataset.tag;
        D.tags = D.tags.includes(g) ? D.tags.filter((z) => z !== g) : D.tags.concat(g);
        D.dirty = true;
      }
      if (a === "mqndoc") {
        D.docs.push({ t: "", u: "" });
        D.dirty = true;
      }
      if (a === "mqndocrm") {
        D.docs.splice(+b.dataset.i, 1);
        D.dirty = true;
      }
      if (a === "mqnsave") mqNoteSave(e, true);
      if (a === "mqnrate" || a === "mqntag" || a === "mqndocrm") mqAutoSave(e, true);
      return K.rerender();
    }
    if (/^mqz(room|go|tk|lui|xem)$/.test(a)) return zoomBam(a, b);
    if (a === "mqcred") {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((x) => x.id === id) || {}, V = { "mqc-n": "1", "mqc-why": "", "mqc-by": S.mqCredBy };
      const onIn = (ev) => {
        if (ev.target.id in V) V[ev.target.id] = ev.target.value;
      };
      document.addEventListener("input", onIn);
      A.dialog({
        title: "Cộng bù ngày Mentor cho " + esc(e.name || "học viên") + "?",
        cls: "dlg-sm",
        ok: "Cộng bù",
        cancel: "Hủy",
        html: `<p class="muted">Ghi nhận sai sót của lượt này (Zoom lỗi, mentor vắng, trừ nhầm...). Học viên được cộng lại ngày và thấy lý do trong trang Hỏi Mentor.</p>
          <div class="stack" style="gap:10px;text-align:left"><label class="qtr-f"><span>Số buổi cộng</span><input id="mqc-n" class="qtr-in" type="number" min="1" max="10" value="1"></label>
          <label class="qtr-f"><span>Lý do</span><textarea id="mqc-why" class="qtr-in" rows="2" placeholder="Ví dụ: Zoom rớt mạng, học viên chưa hỏi xong"></textarea></label>
          <label class="qtr-f"><span>Người cộng</span><input id="mqc-by" class="qtr-in" value="${esc(S.mqCredBy)}" placeholder="Tên của bạn"></label></div>`
      }).then((ok) => {
        document.removeEventListener("input", onIn);
        const g = (k) => V[k] || "";
        if (!ok) return;
        const why = g("mqc-why").trim(), by = g("mqc-by").trim();
        if (!why || !by) {
          A.toast("Ghi lý do và người cộng để học viên và trung tâm đối chiếu", "warn");
          return;
        }
        S.mqCredBy = by;
        localStorage.setItem(A.mq.BYK, by);
        A.mq.credit(id, +g("mqc-n") || 1, why, by);
        K.log("Cộng bù ngày Mentor cho " + (e.name || id));
        A.toast("Đã cộng bù, học viên thấy trong trang Hỏi Mentor");
        K.rerender();
      });
      return;
    }
    if (a === "mqans") {
      const t = K.root.querySelector(`[data-mqans="${CSS.escape(b.dataset.id)}"]`), v = t ? t.value.trim() : "";
      if (!v) {
        A.toast("Gõ câu trả lời trước khi gửi", "warn");
        return;
      }
      delete mqAnsD[b.dataset.id];
      dkSet("a:" + b.dataset.id, null);
      A.mq.answer(b.dataset.id, v, "Mentor");
      K.log("Trả lời câu hỏi Mentor");
      (A.mq.api() ? A.mq.sent() : Promise.resolve(true)).then((ok) => {
        A.toast(
          ok ? "Đã gửi trả lời, học viên thấy ngay trong app" : "Câu này chưa gửi được: có thể Mentor khác vừa trả lời rồi. Bạn xem lại danh sách nhé.",
          ok ? "ok" : "warn"
        );
      });
      return K.rerender();
    }
  }

  // man/mentor/dieu-hanh/go.ts
  var O = ["mqans", "mqn", "mqhw", "mqntpl", "mqnlib", "mqday", "mpq", "mtd", "mt"];
  var cuaMentor = (t) => !!(t && t.dataset) && O.some((k) => t.dataset[k] != null);
  function khiGo(e) {
    if (!cuaMentor(e.target)) return false;
    go(e);
    return true;
  }
  function khiDoi(e) {
    if (!cuaMentor(e.target)) return false;
    doi(e);
    return true;
  }
  function go(e) {
    const t = e.target;
    if (e.target.dataset && e.target.dataset.mqans != null) mqAnsD[e.target.dataset.mqans] = e.target.value;
    if (e.target.dataset && e.target.dataset.mqans != null) {
      const id = e.target.dataset.mqans, a = (A.mq.read(false).asks || []).find((x) => x.id === id);
      if (a)
        dkSet(
          "a:" + id,
          String(e.target.value).trim() && String(e.target.value).trim() !== String((A.mq.cur(a) || {}).answer || "").trim() ? { v: e.target.value, base: mqAnsBase(a) } : null
        );
    }
    if (e.target.dataset && (e.target.dataset.mqn || e.target.dataset.mqhw)) setTimeout(mqNdKeep, 0);
    if (t.dataset.mpq != null) {
      S.mpQ = t.value;
      K.render();
      return;
    }
    if (t.dataset.mtd === "tok") {
      S.TEAMDEMO.tok = t.value.trim();
      S.demoDirty = true;
      const w = K.root.querySelector(".mt-tokerr");
      if (w) w.textContent = mtTokErr();
      if (!S.teamDirty) {
        S.teamDirty = true;
        const sv = K.root.querySelector('[data-a="mtsave"]');
        if (sv && sv.disabled) {
          sv.disabled = false;
          sv.dataset.tat = "mo";
        }
      }
      return;
    }
    if (t.dataset.mt === "name" && S.TEAM && S.TEAM[+t.dataset.i]) {
      S.TEAM[+t.dataset.i].name = t.value;
      if (!S.teamDirty) {
        S.teamDirty = true;
        const sv = K.root.querySelector('[data-a="mtsave"]');
        if (sv && sv.disabled) {
          sv.disabled = false;
          sv.dataset.tat = "mo";
        }
      }
      return;
    }
    if (t.dataset.mqhw && A.mq) {
      const e2 = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id);
      if (!e2) return;
      const D = mqDraft(e2);
      if (!D.hw) return;
      const k = t.dataset.mqhw;
      D.hw[k] = k === "n" ? Math.max(1, Math.min(30, +t.value || 1)) : t.value;
      if (k === "t") {
        const w = ((e2.prof || {}).wt || []).find((x) => x[0] === t.value);
        D.hw.b = w && w[3] && w[2] ? Math.round(w[1] / w[2] * 100) : null;
      }
      D.dirty = true;
      if (k === "t" || t.type === "date") K.rerender();
      return;
    }
    if (t.dataset.mqn && A.mq) {
      const e2 = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id);
      if (!e2) return;
      const D = mqDraft(e2), k = t.dataset.mqn;
      if (k === "note" || k === "tip") D[k] = t.value;
      else {
        const z = D.docs[+t.dataset.i];
        if (z) z[k === "doc-t" ? "t" : "u"] = t.value;
      }
      if (!D.dirty) {
        D.dirty = true;
        K.rerender();
      }
      if (k === "note") mqAutoSave(e2);
      return;
    }
  }
  function doi(e) {
    const t = e.target;
    {
      const t2 = e.target;
      if (t2 && t2.dataset && t2.dataset.mqn && A.mq) {
        const ev = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t2.dataset.id);
        if (ev) mqAutoSave(ev, true);
      }
    }
    if ((t.dataset.mqntpl != null || t.dataset.mqnlib != null) && A.mq && t.value !== "") {
      const ev = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id);
      if (!ev) return;
      const D = mqDraft(ev), C = A.mq.cfg();
      if (t.dataset.mqntpl != null) {
        const s = String((C.noteTpl || [])[+t.value] || "");
        D.tip = D.tip ? D.tip.replace(/\s+$/, "") + "\n" + s : s;
      } else if (t.value === "link") D.docs.push({ t: "", u: "" });
      else {
        const z = (C.docLib || [])[+t.value];
        if (z && !D.docs.some((x) => x.u === z.u)) D.docs.push({ t: z.t || "", u: z.u || "" });
      }
      D.dirty = true;
      if (t.value !== "link") mqAutoSave(ev);
      return K.rerender();
    }
    if (t.dataset.mtd === "on") {
      S.TEAMDEMO.tok = t.checked ? TEAMDEMO0.tok : "";
      S.teamDirty = true;
      S.demoDirty = true;
      return K.rerender();
    }
    if (t.dataset.mtd === "id") {
      S.TEAMDEMO.id = t.value;
      S.teamDirty = true;
      S.demoDirty = true;
      return K.rerender();
    }
    if (t.dataset.mt && S.TEAM) {
      const m = S.TEAM[+t.dataset.i];
      if (!m) return;
      const k = t.dataset.mt;
      if (k === "on") m.on = t.checked;
      else if (k === "name") {
        m.name = t.value;
        return;
      } else if (k === "xung") m.xung = t.value === "cô" ? "cô" : "thầy";
      else if (k === "voice") m.voice = t.value === "nam" ? "nam" : "nu";
      S.teamDirty = true;
      return K.rerender();
    }
    if (t.dataset.mqday != null) {
      const n = +t.dataset.mqday, D = (Array.isArray(K.W.MENTOR_ROOM.days) ? K.W.MENTOR_ROOM.days : []).map(Number).filter((x) => x !== n);
      if (t.checked) D.push(n);
      K.W.MENTOR_ROOM.days = [1, 2, 3, 4, 5, 6, 0].filter((x) => D.includes(x));
      K.markDirty();
      return;
    }
  }

  // man/mentor/dieu-hanh/khung-noi.ts
  var MQDK = "itts-mq-dock";
  var mqDK = () => K.readJSON(MQDK, {});
  var mqDkBarH = () => A.rongMan() > 900 ? 36 : 44;
  function mqDockFit(el, o2) {
    const w0 = parseFloat(el.style.width) || el.offsetWidth || 640, h0 = el.offsetHeight || 360, D = Object.assign(mqDK(), o2 || {}), wide = A.rongMan() > 900;
    const sb = document.body.getBoundingClientRect(), z = document.body.offsetWidth && sb.width ? sb.width / document.body.offsetWidth : 1, vw = innerWidth / z, vh = innerHeight / z;
    const side = wide && document.querySelector(".mqs-side"), sl = side ? side.getBoundingClientRect().left / z : 0;
    const def = wide ? sl > 200 ? vw - sl - 20 : 480 : vw * 0.62, barH = mqDkBarH();
    const k = Math.max(0.2, Math.min(1.5, Math.max(200, Math.min(vw - 16, D.w || def)) / w0, vh * (wide ? 0.8 : 0.6) / h0, (vh - barH - 16) / h0));
    const W = w0 * k, H = h0 * k, r = Math.max(8, Math.min(vw - W - 8, D.r != null ? D.r : wide ? 20 : 12)), b = Math.max(8, Math.min(vh - H - barH - 8, D.b != null ? D.b : wide ? 20 : 12));
    el.style.setProperty("--dk", k.toFixed(3));
    el.style.right = r + "px";
    el.style.bottom = b + "px";
    if (S.mqDockBar) Object.assign(S.mqDockBar.style, { right: r + "px", bottom: b + "px", width: Math.round(W) + "px", height: Math.round(H + barH) + "px" });
    const de = document.documentElement;
    de.classList.add("mq-docked");
    de.style.setProperty("--mqdkpad", Math.round(H + b + barH + 24) + "px");
    return { W, H, r, b, w0, vw, vh, barH };
  }
  var MQDH = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];
  var mqDkSave = (o2) => {
    if (o2)
      try {
        localStorage.setItem(MQDK, JSON.stringify(Object.assign(mqDK(), o2)));
      } catch (er) {
      }
  };
  function mqDkSize(st, h, dx, dy) {
    const ar = st.H / st.W, c = [];
    if (h.includes("e")) c.push(st.W + dx);
    if (h.includes("w")) c.push(st.W - dx);
    if (h.includes("s")) c.push((st.H + dy) / ar);
    if (h.includes("n")) c.push((st.H - dy) / ar);
    const w = Math.max(
      200,
      c.reduce((m, x) => Math.abs(x - st.W) > Math.abs(m - st.W) ? x : m, st.W)
    ), H2 = w * ar, o2 = { w };
    o2.r = h.includes("e") ? st.r - (w - st.W) : st.r;
    o2.b = h.includes("s") ? st.b - (H2 - st.H) : st.b;
    return o2;
  }
  function mqDockUi(on) {
    if (!on) {
      if (S.mqDockBar) {
        S.mqDockBar.remove();
        S.mqDockBar = null;
      }
      return;
    }
    if (S.mqDockBar) return;
    const I = A.icon || {}, T = (k) => esc(A.mq.tx(k)), rr = A.mq.rooms().find((x) => x.id === S.mqHostRoom);
    S.mqDockBar = document.createElement("div");
    S.mqDockBar.className = "mq-dock-ui";
    S.mqDockBar.innerHTML = `<div class="mq-dk-top pointer-events-auto absolute left-0 right-0 top-0 h-9 flex items-center gap-2 pr-1 pl-3 py-0 [border-radius:16px_16px_0_0] bg-[#2A2D36] text-[#C9CCD6] cursor-grab [touch-action:none] select-none focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:-2px] max-900:h-11" data-dk="move" tabindex="0" role="group" title="${T("mqDockMove")}" aria-label="${T("mqDockMove")}">${I.move ? I.move(15) : ""}<span class="flex-1 min-w-0 text-13 font-semibold text-[#E9EAF0] overflow-hidden text-ellipsis whitespace-nowrap">${esc(rr ? A.mq.roomName(rr) : "")}</span><button type="button" class="mq-dk-b" data-dk="back" title="${T("mqDockBack")}">${I.video ? I.video(16) : ""}<span>${T("mqDockBackS")}</span></button></div>` + MQDH.map(
      (h) => `<span class="mq-dk-h pointer-events-auto absolute [touch-action:none] z-1 ${h}" data-h="${h}" title="${T("mqDockSize")}" aria-hidden="true"></span>`
    ).join("");
    document.body.appendChild(S.mqDockBar);
    S.mqDockBar.addEventListener("click", (e) => {
      if (!e.target.closest('[data-dk="back"]')) return;
      const s = document.getElementById("mq-zslot");
      if (s) s.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    S.mqDockBar.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest('[data-dk="back"]')) return;
      const hd = e.target.closest("[data-h]"), mv = !hd && e.target.closest('[data-dk="move"]'), el = S.mqZ.el;
      if (!hd && !mv || !el) return;
      e.preventDefault();
      const tg = hd || mv;
      tg.setPointerCapture && tg.setPointerCapture(e.pointerId);
      const st = mqDockFit(el), x0 = e.clientX, y0 = e.clientY, z = st.vw ? innerWidth / st.vw : 1;
      let last = null;
      document.documentElement.classList.add("mq-dk-drag");
      document.documentElement.style.setProperty("--mqdkcur", getComputedStyle(tg).cursor);
      const move = (ev) => {
        const dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z;
        const f = mqDockFit(el, hd ? mqDkSize(st, hd.dataset.h || "", dx, dy) : { r: st.r - dx, b: st.b - dy });
        last = hd ? { w: Math.round(f.W), r: f.r, b: f.b } : { r: f.r, b: f.b };
      };
      const up = () => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        removeEventListener("pointercancel", up);
        document.documentElement.classList.remove("mq-dk-drag");
        mqDkSave(last);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
      addEventListener("pointercancel", up);
    });
    S.mqDockBar.addEventListener("keydown", (e) => {
      const el = S.mqZ.el;
      if (!el || !e.target.closest('[data-dk="move"]') || e.target.closest("button")) return;
      const st = mqDockFit(el), d = e.shiftKey ? 40 : 12;
      const o2 = {
        ArrowLeft: { r: st.r + d },
        ArrowRight: { r: st.r - d },
        ArrowUp: { b: st.b + d },
        ArrowDown: { b: st.b - d },
        "+": { w: st.W + d },
        "=": { w: st.W + d },
        "-": { w: st.W - d }
      }[e.key];
      if (!o2) return;
      e.preventDefault();
      const f = mqDockFit(el, o2);
      mqDkSave("w" in o2 ? { w: Math.round(f.W) } : { r: f.r, b: f.b });
    });
  }
  var mqInDock = (t) => t && t.closest && t.closest(".mq-dock,.mq-dock-ui");
  var mqTDist = (ts) => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
  var mqPinchEnd = (e) => {
    if (!S.mqPinch || e.touches.length >= 2) return;
    if (S.mqPinch.on) mqDkSave(S.mqPinch.last);
    S.mqPinch = null;
  };
  var mqDkUnpad = () => {
    const de = document.documentElement;
    de.classList.remove("mq-docked");
    de.style.removeProperty("--mqdkpad");
  };
  var mqDoThanh = () => {
    const b = document.querySelector(".mqc-bar");
    if (!b) return;
    let h = b.offsetHeight;
    b.querySelectorAll(".mqs-gone").forEach((x) => {
      h -= x.offsetHeight + 12;
    });
    document.documentElement.style.setProperty("--mqbh", h + "px");
  };
  function mqDock(force) {
    const el = S.mqZ.el, s = document.getElementById("mq-zslot");
    if (!el || !el.isConnected) {
      if (S.mqDockH || document.documentElement.classList.contains("mq-docked")) {
        mqDkUnpad();
        S.mqDockH = 0;
      }
      mqDockUi(false);
      return;
    }
    const was = el.classList.contains("mq-dock");
    let on = false;
    if (S.mqZ.st === "on" && s && el.parentNode === s && K.route === "mentorq") {
      const r = s.getBoundingClientRect(), bb = document.querySelector(".qtr-top"), top = bb ? Math.max(0, bb.getBoundingClientRect().bottom) : 0;
      on = r.bottom < top + (was ? 140 : 100);
    }
    if (on && !was) {
      S.mqDockH = s.offsetHeight;
      el.style.width = el.offsetWidth + "px";
    }
    if (on && s.style.minHeight !== S.mqDockH + "px") s.style.minHeight = S.mqDockH + "px";
    if (on === was) {
      if (on && force) mqDockFit(el);
      return;
    }
    if (!on) {
      if (s) s.style.minHeight = "";
      ["width", "right", "bottom"].forEach((k) => el.style.removeProperty(k));
      mqDkUnpad();
      S.mqDockH = 0;
    }
    el.classList.toggle("mq-dock", on);
    mqDockUi(on);
    if (on) mqDockFit(el);
    if (on) {
      el.title = A.mq.tx("mqDockBack");
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.setAttribute("aria-label", A.mq.tx("mqDockBack"));
    } else {
      el.removeAttribute("title");
      el.removeAttribute("role");
      el.removeAttribute("tabindex");
      el.removeAttribute("aria-label");
    }
  }
  var mqDockGo = (e) => {
    const d = e.target.closest && e.target.closest(".mq-dock");
    if (!d) return;
    const ui = e.target.closest("button,a,input,select,textarea,[role=button],[role=menuitem],[role=menu],[role=dialog],li");
    if (ui && ui !== d) return;
    const s = document.getElementById("mq-zslot");
    if (s) s.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  function batDau7() {
    document.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 2 || !S.mqZ.el || !S.mqZ.el.classList.contains("mq-dock") || ![...e.touches].every((t) => mqInDock(t.target))) return;
        const st = mqDockFit(S.mqZ.el);
        S.mqPinch = { d0: mqTDist(e.touches), st, last: null, on: false };
      },
      { capture: true, passive: true }
    );
    document.addEventListener(
      "touchmove",
      (e) => {
        if (!S.mqPinch || e.touches.length !== 2 || !S.mqZ.el) return;
        if (!S.mqPinch.on && Math.abs(mqTDist(e.touches) - S.mqPinch.d0) < 8) return;
        S.mqPinch.on = true;
        e.preventDefault();
        e.stopPropagation();
        const f = mqDockFit(S.mqZ.el, { w: Math.max(200, S.mqPinch.st.W * (mqTDist(e.touches) / S.mqPinch.d0)) });
        S.mqPinch.last = { w: Math.round(f.W) };
      },
      { capture: true, passive: false }
    );
    document.addEventListener("touchend", mqPinchEnd, true);
    document.addEventListener("touchcancel", mqPinchEnd, true);
    addEventListener(
      "scroll",
      () => {
        if (!S.mqDockRaf)
          S.mqDockRaf = requestAnimationFrame(() => {
            S.mqDockRaf = 0;
            mqDock();
          });
      },
      { passive: true }
    );
    addEventListener("resize", () => {
      mqDoThanh();
      mqDock(true);
    });
    setInterval(() => {
      if (S.mqZ.el || S.mqDockH || S.mqDockBar || document.documentElement.classList.contains("mq-docked")) mqDock();
    }, 1e3);
    document.addEventListener("click", mqDockGo, true);
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("mq-dock")) {
        e.preventDefault();
        mqDockGo(e);
      }
    });
  }

  // man/mentor/dieu-hanh/nhip.ts
  function mqPresSig() {
    const d = A.mq.read(false);
    return JSON.stringify([
      S.mqZ.st === "on" ? A.mq.zoom.people().map((u) => u.id + (u.hold ? "h" : "")) : S.mqZ.st,
      d.list.filter((e) => e.status === "in" || e.status === "call").map((e) => e.id + e.status)
    ]);
  }
  function mqSigNow() {
    const N = A.mq.net(), d = A.mq.read(false);
    return JSON.stringify([
      A.mq.liveNow().map((id) => {
        const L = A.mq.liveBy(id) || {};
        return id + (L.by || "") + (L.pause || "");
      }).join(),
      d.list.map(
        (e) => e.id + e.status + e.calls + (e.want || "") + (e.zc || "") + (e.noteAt || "") + (e.status === "call" ? ":" + e.callAt + (+e.ackAt > 0 ? "a" : "") : "") + (e.status === "in" ? ":" + (e.run ? 1 : 0) + (e.pz || "") + (+e.sGone ? "g" : "") : "")
      ),
      (d.hist || []).map((e) => e.noteAt || 0).join(),
      d.asks.map((a) => a.status + (a.more || []).length + (a.adds || []).length),
      (d.cred || []).length,
      (d.hist || []).length,
      A.mq.nowSlot() ? 1 : 0,
      A.mq.srv(),
      S.mqZ.st === "on" ? JSON.stringify(A.mq.zoom.people()) : S.mqZ.st,
      N.net,
      N.err,
      N.zoom,
      JSON.stringify(N.rooms || {})
    ]);
  }
  function batDau8() {
    setInterval(() => {
      if (!A.mq) return;
      if (K.route !== "mentorq") {
        if (A.mq.hb()) {
          A.mq.poll();
          A.mq.liveBeat();
        }
        return;
      }
      if (S.mqHostRoom && S.mqZ.st === "on")
        mqZkSync(
          S.mqHostRoom,
          A.mq.read(false).list.find((e) => e.room === S.mqHostRoom && ["in", "call"].includes(e.status))
        );
      A.mq.poll();
      A.mq.liveBeat();
      const sg = mqSigNow();
      const typing = document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName);
      const pres = mqPresSig();
      if (S.mqSig && sg !== S.mqSig && (!typing || pres !== S.mqPres) && !document.querySelector(".dlg-back")) {
        S.mqSig = sg;
        S.mqPres = pres;
        K.rerender();
        return;
      }
      S.mqPres = pres;
      S.mqSig = sg;
      const now = Date.now(), cs = +A.mq.cfg().callSecs || 30;
      K.root.querySelectorAll("[data-mqbrk]").forEach((x) => {
        const l = A.mq.breakMs() - (now - +x.dataset.mqbrk);
        if (l <= 0) {
          x.removeAttribute("data-mqbrk");
          setTimeout(K.rerender, 0);
        } else x.textContent = Math.ceil(l / 1e3);
      });
      K.root.querySelectorAll("[data-mqshcd]").forEach((x) => {
        x.textContent = Math.max(0, Math.ceil((+x.dataset.mqshcd - now) / 1e3));
      });
      K.root.querySelectorAll("[data-mqaway]").forEach((x) => {
        x.textContent = mqClock(now - +x.dataset.mqaway);
      });
      K.root.querySelectorAll("[data-mqcd]").forEach((x) => {
        x.textContent = Math.max(0, Math.ceil((cs * 1e3 - (now - +x.dataset.mqcd)) / 1e3));
      });
      K.root.querySelectorAll("[data-mqleft]").forEach((x) => {
        const e0 = A.mq.read(false).list.find((z) => z.id === x.dataset.mqleft);
        if (!e0 || S.mqGoneAt && e0.id === S.mqCurId) return;
        const lf = A.mq.turnLeft(e0);
        x.textContent = mqClock(lf);
        const w = x.closest(".mqs-clock");
        if (w) {
          w.classList.toggle("over", lf < 0);
          w.classList.toggle("warn", lf >= 0 && lf < (+A.mq.cfg().warnMins || 1) * 6e4);
        }
      });
    }, 1e3);
  }

  // man/mentor/dieu-hanh/quan-tri.ts
  var HAM = {
    mpLoad,
    WD,
    MP_T0,
    canRoomP,
    mpInit,
    mpMyLive,
    mpRoomName,
    mpStatsNow,
    mpTok,
    mpTurns,
    vnDay,
    mqFlip,
    mqZAttach,
    mqZkSync,
    mqClock,
    mqGoneWarn,
    mqNm,
    mqZOpen,
    teamLoad,
    mtTokErr,
    portalUrl,
    teamLive,
    MQK,
    mqLS,
    mqShiftSeen,
    MQT,
    mqAnsGet,
    mqDkOk,
    mqDraft,
    mqLive,
    mqStars,
    mqTestLabel,
    mqTypeAvail,
    mqWeakest,
    MQ_BOOT,
    MQ_CHIME,
    mqAlert,
    mqHush,
    mqPlay,
    MQ_WHY,
    mqCfgSync,
    mqFiles,
    mqTHint0,
    mqTime,
    mqDock,
    mqDoThanh,
    zoomTai,
    mqSigNow,
    mqSS
  };
  A.qtrMentor = (boiCanh) => {
    Object.defineProperties(K, Object.getOwnPropertyDescriptors(boiCanh));
    batDau();
    batDau4();
    batDau2();
    batDau3();
    batDau6();
    batDau7();
    batDau5();
    batDau8();
    const cau = Object.getOwnPropertyDescriptors(HAM), s = S;
    Object.keys(S).forEach((k) => cau[k] = { get: () => s[k], set: (v) => s[k] = v, enumerable: true, configurable: true });
    return { ...HAM, S, bam, khiGo, khiDoi, cau };
  };
})();
