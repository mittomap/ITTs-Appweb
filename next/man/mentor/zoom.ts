import type { VeZoom } from './kieu';
import { A, cfg, tx } from './gio';
import { api, HB, read, ADM, subs, poll } from './hang-cho';

/* Phòng Zoom thật (Zoom Meeting SDK for Web, Component View: khung Zoom nhúng ngay trong trang).
   SDK tải từ CDN jsDelivr (bản npm @zoom/meetingsdk, số phiên bản sửa ở admin: zoomVer). Vé (JWT) do máy chủ ký bằng Client Secret,
   app không bao giờ thấy khóa. Mọi máy (cả điện thoại) đều vào trong trang; không bao giờ mở link mời hay app Zoom ngoài (16/12/2026).
   Zoom báo đã vào phòng thì tính lượt (enter); Zoom báo đã rời phòng thì xong lượt (end). */
let ZCONN = ''; /* trạng thái nối của Zoom trên máy này */
export const zoom = (() => {
  let zc: any = null,
    ZU: Record<string, any> = {};
  const ver = () => String(cfg().zoomVer || '6.10.5').replace(/[^\d.]/g, '') || '6.10.5';
  const js = (src: string) =>
    new Promise<void>((ok, no) => {
      if ([...document.scripts].some((x) => x.src === src)) return ok();
      const t = document.createElement('script');
      t.src = src;
      t.onload = () => ok();
      t.onerror = () => no(new Error('load'));
      document.head.appendChild(t);
    });
  /* Tải SDK từ CDN chính của Zoom (source.zoom.us). Không dùng jsDelivr: gói @zoom/meetingsdk hơn 150 MB, vượt giới hạn 50 MB của jsDelivr nên bị chặn */
  /* iPhone, iPad (16/12/2026, anh thử): video tự bung toàn màn hình, vuốt nhỏ lại thì dừng; không nghe thấy tiếng.
     - Thẻ video nào cũng phải có playsinline trước khi phát, không thì Safari iPhone mở toàn màn hình. Một vài thẻ video Zoom tạo không có
       thuộc tính này, nên vá play(): trước khi phát gắn playsinline; lỡ bung toàn màn hình rồi thu lại (webkitendfullscreen) thì phát tiếp.
     - Âm thanh: Safari chỉ cho phát tiếng sau một lần chạm. Ghi lại mọi AudioContext Zoom tạo; khi Zoom còn hiện nút Kết nối âm thanh
       thì app hiện dải "Bật tiếng" trên khung video, chạm một lần là mở lại âm thanh và bấm Kết nối âm thanh của Zoom trong cùng lần chạm */
  const ACS: AudioContext[] = [];
  const patch = () => {
    if (window.__mqPatched) return;
    window.__mqPatched = 1;
    try {
      const P = HTMLMediaElement.prototype as any,
        play0 = P.play;
      P.play = function (this: any) {
        try {
          if (this.tagName === 'VIDEO' && !this.hasAttribute('playsinline')) {
            this.setAttribute('playsinline', '');
            this.setAttribute('webkit-playsinline', '');
            this.playsInline = true;
          }
          if (this.tagName === 'VIDEO' && !this.__mqFs) {
            this.__mqFs = 1;
            this.addEventListener('webkitendfullscreen', () => {
              const v = this;
              setTimeout(() => {
                try {
                  if (v.isConnected && v.paused) v.play().catch(() => {});
                } catch (e) {
                  /* bỏ qua */
                }
              }, 50);
            });
          }
        } catch (e) {
          /* bỏ qua */
        }
        return play0.apply(this, arguments);
      };
    } catch (e) {
      /* bỏ qua */
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        const W: any = function (...a: any[]) {
          const c = new AC(...a);
          ACS.push(c);
          return c;
        };
        W.prototype = AC.prototype;
        Object.setPrototypeOf(W, AC);
        window.AudioContext = W;
        if (window.webkitAudioContext) window.webkitAudioContext = W;
      }
    } catch (e) {
      /* bỏ qua */
    }
  };
  const joinBtn = (el: HTMLElement) =>
    el &&
    el.querySelector<HTMLElement>('button[aria-label="Kết nối âm thanh"], button[aria-label="Join Audio"], [title="Kết nối âm thanh"], [title="Join Audio"]');
  const unlock = (el: HTMLElement) => {
    ACS.forEach((c) => {
      try {
        if (c.state !== 'running') c.resume();
      } catch (e) {
        /* bỏ qua */
      }
    });
    document.querySelectorAll('audio').forEach((a) => {
      try {
        if (a.paused) a.play().catch(() => {});
      } catch (e) {
        /* bỏ qua */
      }
    });
    const b = joinBtn(el);
    if (b) {
      try {
        b.click();
      } catch (e) {
        /* bỏ qua */
      }
    }
  };
  /* Dải Bật tiếng đặt ngay trên khung Zoom (ngoài phần Zoom tự vẽ): hiện khi Zoom còn nút Kết nối âm thanh hoặc âm thanh trình duyệt đang bị khóa */
  const soundBar = (el: HTMLElement, c0: any) => {
    let bar: HTMLElement | null = null;
    const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
    const need = () => !!joinBtn(el) || (ios && ACS.some((c) => c.state === 'suspended'));
    const tick = () => {
      if (zc !== c0 || !el.isConnected) {
        if (bar) bar.remove();
        clearInterval(T);
        return;
      }
      if (need()) {
        if (!bar) {
          bar = document.createElement('div');
          bar.className = 'mq-snd';
          bar.setAttribute('role', 'alert');
          bar.setAttribute('data-keep', '');
          bar.innerHTML = `<span class="inline-flex flex-none">${A.icon.volume ? A.icon.volume(20) : ''}</span><span class="flex-1 min-w-45">${A.esc(tx('zSound'))}</span><button type="button" class="${ADM ? 'qtr-btn pri' : 'btn b-r'}">${A.esc(tx('zSoundBtn'))}</button>`;
          bar.querySelector('button')!.addEventListener('click', () => {
            unlock(el);
            setTimeout(tick, 600);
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
    const T = setInterval(tick, 1000);
    setTimeout(tick, 1500);
  };
  /* Thanh công cụ gọn (16/12/2026, anh báo 2 lần: học viên bấm nhầm chia sẻ, phụ đề, phản ứng... màn hình nhảy, hộp phụ đề đè ra ngoài khung).
     Component View không có tùy chọn ẩn từng nút; Zoom hướng dẫn dùng CSS ẩn nút không cần. App giữ nút mic, camera (và Kết nối âm thanh),
     ẩn các nút còn lại trên thanh công cụ và các nút đổi bố cục ở đầu khung video. Rời phòng dùng nút của app. Tắt ở admin: zoomTrim */
  const KEEP = ['Kết nối âm thanh', 'Tắt tiếng', 'Bật tiếng', 'Bắt đầu video', 'Dừng video', 'Join Audio', 'Mute', 'Unmute', 'Start Video', 'Stop Video'];
  const keepB = (b: Element) => {
    const l = (b.getAttribute('aria-label') || b.getAttribute('title') || '').trim();
    return KEEP.includes(l) || /micrô|microphone|camera/i.test(l) || /(bắt đầu|bật|start|dừng|tắt|stop)\b[^,]*(video|âm thanh|audio)/i.test(l);
  };
  const trim = (el: HTMLElement) => {
    if (cfg().zoomTrim === false) return;
    const B = [...el.querySelectorAll('button')],
      k = B.find(keepB);
    if (!k) return;
    let bar = k.parentElement;
    while (bar && bar !== el && bar.querySelectorAll('button').length < 4) bar = bar.parentElement;
    if (bar && bar !== el)
      ([...bar.children] as HTMLElement[]).forEach((c) => {
        const keep = [...c.querySelectorAll('button')].concat(c.tagName === 'BUTTON' ? [c as HTMLButtonElement] : []).some(keepB);
        const want = keep ? '' : 'none';
        if (c.style.display !== want) c.style.display = want;
      });
    el.querySelectorAll('[aria-label^="thumbnail-"]').forEach((t) => {
      const p = t.parentElement;
      if (p && p.style.display !== 'none') p.style.display = 'none';
    });
    /* Nút ở đầu khung video (khiên Thông tin cuộc họp / bảo mật, ô vuông đổi chế độ xem): popup của Zoom bật ra bị thanh Hàng chờ che, và bảng thông tin cuộc họp có thể lộ mã phòng.
       Ẩn mọi nút nằm ở dải trên cùng của khung (cao 64px) không phải nút mic, camera; kèm nhận theo nhãn phòng khi Zoom đổi vị trí (anh 17/12/2026: "ẩn luôn cái nút đó đi") */
    const top = el.getBoundingClientRect().top;
    el.querySelectorAll<HTMLElement>('button, [role="button"]').forEach((b) => {
      if (keepB(b) || b.style.display === 'none') return;
      const r = b.getBoundingClientRect(),
        l = camLbl(b);
      if ((r.height && r.top - top < 64) || HEAD_RX.test(l)) b.style.display = 'none';
    });
  };
  const HEAD_RX = /thông tin cuộc họp|meeting info|bảo mật|security|chế độ xem|^view$|bố cục|layout|gallery|speaker view|người nói|xem dạng lưới/i;
  /* Khung hình trong Zoom khi tắt camera (anh 17/12/2026: "ko dùng avatar zoom", rồi "dùng avatar khác đẹp hơn"):
     - Mentor: ảnh minh họa của phòng (admin › Hỏi Mentor › Phòng, cùng ảnh ở thẻ phòng học viên thấy), không có thì vòng chữ viết tắt.
     - Học viên, người khác: vòng chữ viết tắt cùng kiểu avatar trong app (.mp-av: nền đỏ nhạt, chữ đỏ), cỡ vừa phải (22% ô, 44–104px), không to như ảnh Zoom.
     - Ô chưa có ảnh (Zoom chỉ hiện tên giữa ô, bị cắt): thêm vòng chữ phía trên, tên nhỏ bên dưới.
     - Chế độ người nói: Zoom hiện người được ghim 2 lần (khung chính + dải ô nhỏ), mỗi ô có nhãn "Xóa ghim": ẩn ô trùng nhỏ hơn và nhãn bỏ ghim (app tự ghim người kia).
     Dựa vào cấu trúc trang của Zoom Meeting SDK 6.10.5 (aria-label "<tên>'s Avatar", img alt "avatar of user"); đổi bản SDK thì kiểm lại (docs/04) */
  let AV = { img: '', mentor: '' };
  const avIni = (n: string) =>
    String(n || '')
      .replace(/\s*\(\d{3,6}\)\s*$/, '')
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((w) => w.charAt(0))
      .join('')
      .toUpperCase() || '?';
  const avSrc = (n: string) => {
    const cs = getComputedStyle(document.documentElement),
      bg = cs.getPropertyValue('--redT').trim() || '#FDE8EA',
      fg = cs.getPropertyValue('--redI').trim() || '#B3121D';
    return (
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="60" fill="${bg}"/><text x="60" y="60" dy=".35em" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-size="40" font-weight="600" letter-spacing="1" fill="${fg}">${A.esc(avIni(n))}</text></svg>`,
      ) +
      '#mqav'
    );
  };
  const bare = (n: string) =>
    String(n || '')
      .replace(/\s*\(\d{3,6}\)\s*$/, '')
      .trim();
  let HOSTS: string[] | null = null,
    AVS: Record<string, string> = {}; /* tính một lần mỗi lượt vẽ (Zoom đổi trang liên tục khi có người nói) */
  const isMentor = (n: string) => {
    if (AV.mentor && bare(n) === bare(AV.mentor)) return true;
    if (/\(\d{3,6}\)\s*$/.test(n)) return false;
    if (!HOSTS) {
      try {
        HOSTS = (zc && zc.getAttendeeslist ? zc.getAttendeeslist() || [] : []).filter((x: any) => x.isHost).map((x: any) => x.userName || x.displayName);
      } catch (e) {
        HOSTS = [];
      }
    }
    return HOSTS!.includes(n);
  };
  const avFor = (n: string) => (AV.img && isMentor(n) ? AV.img : AVS[n] || (AVS[n] = avSrc(n)));
  const PIN_RX = /^(Xóa ghim|Bỏ ghim|Remove pin|Unpin|Xóa làm nổi bật|Bỏ làm nổi bật|Remove spotlight)$/i;
  const appAv = (el: HTMLElement) => {
    const tiles = [...el.querySelectorAll<HTMLElement>('[aria-label$="\'s Avatar"]')],
      bgc = getComputedStyle(document.documentElement).getPropertyValue('--redT').trim() || '#FDE8EA';
    HOSTS = null;
    AVS = {};
    tiles.forEach((t) =>
      t.querySelectorAll<HTMLElement>('button, [role="button"]').forEach((b: HTMLElement) => {
        if (PIN_RX.test(A.ngat.bo(b.textContent).trim())) {
          t.dataset.mqpin = '1';
          if (b.style.display !== 'none') b.style.display = 'none';
        }
      }),
    );
    /* Chỉ gộp ô trùng của người được ghim (mọi ô trong nhóm đều có nhãn bỏ ghim): hai người khác nhau trùng tên vẫn hiện đủ */
    const by: Record<string, HTMLElement[]> = {};
    tiles.forEach((t) => {
      const k = t.getAttribute('aria-label')!;
      (by[k] = by[k] || []).push(t);
    });
    Object.keys(by).forEach((k) => {
      const L = by[k],
        show = (t: HTMLElement) => {
          if (t.dataset.mqdup) {
            t.style.display = '';
            delete t.dataset.mqdup;
          }
        };
      if (L.length < 2 || !L.every((t: HTMLElement) => t.dataset.mqpin)) {
        L.forEach(show);
        return;
      }
      const A0 = L.map((t: HTMLElement) => {
        const r = t.getBoundingClientRect();
        return { t, a: r.width * r.height };
      });
      if (A0.every((x: any) => !x.a) && L.every((t: HTMLElement) => !t.dataset.mqdup)) return; /* chưa đo được (khung đang ẩn): để nguyên, lần sau làm */
      L.forEach(show); /* đo lại khi tất cả cùng hiện, tránh ô to bị ẩn mãi */
      const M = L.map((t: HTMLElement) => {
        const r = t.getBoundingClientRect();
        return { t, a: r.width * r.height };
      });
      if (M.every((x: any) => !x.a)) return;
      const keep = M.reduce((a: any, b: any) => (b.a > a.a ? b : a)).t;
      L.forEach((t: HTMLElement) => {
        if (t !== keep) {
          t.dataset.mqdup = '1';
          t.style.display = 'none';
        }
      });
    });
    tiles.forEach((t) => {
      if (t.dataset.mqdup) return;
      const n = t.getAttribute('aria-label')!.replace(/'s Avatar$/, ''),
        src = avFor(n),
        sz = Math.round(Math.max(44, Math.min(104, (t.clientWidth || 300) * 0.22)));
      const im = t.querySelector<HTMLImageElement>('img[alt="avatar of user"]');
      if (im) {
        if (im.getAttribute('src') !== src) {
          im.setAttribute('src', src);
          im.onerror = () => {
            im.onerror = null;
            im.setAttribute('src', avSrc(n));
          };
        }
        if (im.dataset.mqsz !== String(sz)) {
          im.dataset.mqsz = String(sz);
          Object.assign(im.style, { width: sz + 'px', height: sz + 'px', maxWidth: 'none', borderRadius: '50%', objectFit: 'cover', background: bgc });
        }
        return;
      }
      /* Ô chỉ có tên giữa ô: thêm vòng chữ phía trên tên */
      ([...t.children] as HTMLElement[]).forEach((c) => {
        if (c.children.length || !(c.textContent || '').trim().startsWith(bare(n)) || c.dataset.mqav === src + sz) return;
        c.dataset.mqav = src + sz;
        Object.assign(c.style, {
          paddingTop: sz + 10 + 'px',
          backgroundImage: `url("${src}")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center top',
          backgroundSize: `${sz}px ${sz}px`,
          fontSize: '13px',
          fontWeight: '600',
          maxWidth: '90%',
          textAlign: 'center',
          color: 'rgba(255,255,255,.85)',
        });
      });
    });
  };
  /* Tự bật, tắt mic và camera của chính máy này (autoAV). Mic qua zc.mute(); camera không có hàm riêng nên bấm nút Bắt đầu video / Dừng video
     của Zoom. Chỉ làm khi trạng thái cần đổi (người dùng tự bật, tắt giữa chừng thì app không giành lại cho tới lần đổi sau) */
  /* Nhãn nút camera đổi theo bản Zoom, ngôn ngữ ("Start Video", "start my video", "Bắt đầu video", "Bật video"...): nhận theo mẫu chữ, không so đúng từng chữ (anh 17/12/2026: Mentor cho học viên ra rồi camera vẫn bật) */
  const CAM_ON = /(bắt đầu|bật|start)\b[^,]*video/i,
    CAM_OFF = /(dừng|tắt|stop)\b[^,]*video/i;
  const camLbl = (b: Element) => (b.getAttribute('aria-label') || b.getAttribute('title') || '').trim();
  const camBtn = (el: HTMLElement, on: boolean) => [...el.querySelectorAll('button')].find((b) => (on ? CAM_ON : CAM_OFF).test(camLbl(b)));
  /* setAV trả về true khi camera đã đúng trạng thái (vừa bấm, hoặc vốn đã đúng); chưa thấy nút thì vòng kiểm sau thử lại. mic chỉ đổi một lần mỗi lần đổi trạng thái */
  const setAV = (c: any, el: HTMLElement, on: boolean, mic?: boolean) => {
    if (mic !== false) {
      try {
        Promise.resolve(c.mute(!on)).catch(() => {});
      } catch (e) {
        /* bỏ qua */
      }
    }
    const b = camBtn(el, on);
    if (b) {
      try {
        b.click();
      } catch (e) {
        /* bỏ qua */
      }
    }
    return !!b || !!camBtn(el, !on);
  };
  /* Zoom tự bật ô gợi ý "Xem các ứng dụng đang truy cập nội dung cuộc họp của bạn" 10 giây khi vào phòng, đè lên trang (anh nhắc 17/12/2026).
     SDK không có tùy chọn tắt: theo dõi ô gợi ý (role=tooltip) Zoom chèn vào trang, đúng câu đó thì ẩn. Các gợi ý khi rê chuột lên nút vẫn giữ */
  let tipObs: MutationObserver | null = null;
  const TIP_RX = /ứng dụng đang truy cập nội dung|apps that are accessing your meeting content/i;
  const tipCheck = (n: any) => {
    if (!n || n.nodeType !== 1) return;
    const L = n.getAttribute('role') === 'tooltip' ? [n] : n.querySelectorAll ? n.querySelectorAll('[role="tooltip"]') : [];
    L.forEach((t: HTMLElement) => {
      if (TIP_RX.test(A.ngat.bo(t.textContent))) t.style.setProperty('display', 'none', 'important');
    });
  };
  /* Chỉ theo dõi 40 giây sau mỗi lần vào phòng (ô gợi ý tự bật lúc đó), quét thêm mỗi nửa giây phòng khi chữ được gắn sau */
  let tipEnd = 0,
    tipT = 0;
  const tipHide = () => {
    tipEnd = Date.now() + 40000;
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
  const load = () => {
    patch();
    if (window.ZoomMtgEmbedded) return Promise.resolve();
    const v = ver(),
      b = 'https://source.zoom.us/' + v + '/lib/vendor/';
    return ['react', 'react-dom', 'redux', 'redux-thunk', 'lodash', 'react-redux']
      .reduce((p, n) => p.then(() => js(b + n + '.min.js')), Promise.resolve())
      .then(() => js('https://source.zoom.us/zoom-meeting-embedded-' + v + '.min.js'));
  };
  return {
    demo: () => !api(),
    /* Điện thoại, máy tính bảng (kể cả iPad báo là Mac): mở bằng app Zoom. Cửa sổ máy tính hẹp vẫn nhúng trong trang */
    mobile: () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)),
    /* Lỗi nhúng Zoom: { code, why } để báo đúng cho học viên và ghi lại cho admin (A.mq.zoom.last) */
    why: (err: any) => {
      const code = err && (err.errorCode != null ? err.errorCode : err.code != null ? err.code : err.message === 'load' ? 'load' : '');
      const r = String((err && (err.reason || err.message || err.type)) || err || '').slice(0, 160);
      const k =
        String(code) === '3008' || /not started|chưa bắt đầu/i.test(r)
          ? 'notStarted'
          : String(code) === 'load'
            ? 'load'
            : /signature|3712|3705|124/i.test(r + ' ' + code)
              ? 'sig'
              : 'other';
      const o = { code: String(code || ''), reason: r, kind: k, at: Date.now() };
      try {
        localStorage.setItem('itts-mq-zerr', JSON.stringify(o));
      } catch (e) {
        /* bỏ qua */
      }
      try {
        console.warn('[Hỏi Mentor] Zoom không nhúng được', o, err);
      } catch (e) {
        /* bỏ qua */
      }
      return o;
    },
    last: () => {
      try {
        return JSON.parse(localStorage.getItem('itts-mq-zerr') || 'null');
      } catch (e) {
        return null;
      }
    },
    /* el: khung chứa; t: vé; onEnd: Zoom báo đã rời phòng hoặc phòng đóng */
    /* opt: { img: ảnh minh họa phòng, mentor: tên Mentor } để vẽ ô Mentor bằng ảnh phòng khi tắt camera */
    join: (el: HTMLElement, t: VeZoom, name: string, onEnd: () => void, opt?: { img?: string; mentor?: string }) =>
      load().then(async () => {
        AV = { img: (opt && opt.img) || '', mentor: (opt && opt.mentor) || '' };
        /* createClient() của Zoom trả về MỘT client dùng chung cho cả trang: lần vào trước chưa hủy thì lần sau (Thử lại, Vào lại phòng)
         vẫn vẽ vào khung cũ đã gỡ khỏi trang, nên học viên thấy khung đen trong khi thầy thấy học viên đã vào (16/12/2026). Luôn hủy client cũ trước */
        try {
          if (window.ZoomMtgEmbedded.destroyClient) window.ZoomMtgEmbedded.destroyClient();
        } catch (e) {
          /* bỏ qua */
        }
        zc = window.ZoomMtgEmbedded.createClient();
        /* Bố cục 2 người (16/12/2026, anh chốt): mỗi bên thấy người kia là khung chính, hình của mình là ô nhỏ.
         Máy xem được nhiều video (máy tính, phần lớn Android): chế độ người nói (speaker) và ghim người kia làm khung chính, mình nằm ở dải ô nhỏ.
         Máy chỉ xem được 1 luồng video (iPhone, iPad): Zoom chỉ cho chế độ lưới, tối đa 2 ô bằng nhau; khung hẹp thì cho cao gấp đôi
         để 2 ô xếp chồng (người kia trên, mình dưới), không để Zoom đẩy hình mình sang trang 2.
         Khung rộng tối đa zoomW (admin, mặc định 640px), căn giữa, để video không chiếm hết màn hình */
        const cap = () => Math.max(320, Math.min(Number(cfg().zoomW) || 640, el.clientWidth || 640));
        const w = cap();
        /* Các bảng của Zoom (Cài đặt, Người tham gia, Trò chuyện, Thông tin) mặc định kéo thả được và bật ra ở chỗ tùy ý,
         học viên bấm vào là màn hình nhảy lung tung (16/12/2026). Khóa kéo thả các bảng, neo ngay dưới khung video (Zoom tự lật lên trên khi dưới hết chỗ); không cho kéo dãn khung. Không khóa kéo khung video: khóa thì Zoom đặt khung position:absolute, khung không chiếm chỗ nên đè lên phần dưới trang.
         Component View không có tùy chọn ẩn từng nút trên thanh công cụ; nút nào không dùng thì tắt trong cài đặt tài khoản Zoom (docs/08) */
        const pp = { popper: { disableDraggable: true, anchorElement: el, anchorReference: 'anchorEl', placement: 'bottom' } };
        const pop = { setting: pp, participants: pp, chat: pp, meeting: pp, invite: pp, callMe: pp, activeApps: pp };
        const vsz = (x: any) => ({ width: x, height: x < 480 ? Math.max(280, Math.round((x * 9) / 8)) : Math.round((x * 9) / 16) });
        tipHide();
        await zc.init({
          zoomAppRoot: el,
          language: 'vi-VN',
          patchJsMedia: true,
          leaveOnPageUnload: true,
          customize: {
            meetingInfo: [],
            /* ẩn bảng thông tin cuộc họp (số phòng, mật mã, link mời): không ai thấy để vào phòng ngoài app */ video: {
              isResizable: false,
              viewSizes: { default: vsz(w) },
              defaultViewType: 'speaker',
            },
            ...pop,
          },
        });
        zc.on('connection-change', (p: any) => {
          if (p && p.state === 'Closed' && onEnd) onEnd();
        });
        /* Khung đổi cỡ (kéo dãn sidebar, đổi cỡ cửa sổ): video Zoom co giãn theo */
        try {
          if (window.ResizeObserver && zc.updateVideoOptions) {
            let rzT = 0,
              lw = w;
            new ResizeObserver(() => {
              clearTimeout(rzT);
              rzT = window.setTimeout(() => {
                const w2 = cap();
                if (Math.abs(w2 - lw) < 24) return;
                lw = w2;
                try {
                  zc.updateVideoOptions({ viewSizes: { default: vsz(w2) } });
                } catch (e) {
                  /* bản SDK cũ */
                }
              }, 200);
            }).observe(el);
          }
        } catch (e) {
          /* bỏ qua */
        }
        /* Người ở phòng chờ Zoom có thể không nằm trong getAttendeeslist(): ghi lại từ sự kiện Zoom gửi (user-added/updated/removed) để Mentor thấy tên và cho vào từ app */
        ZU = {};
        ['user-added', 'user-removed', 'user-updated'].forEach((ev) => {
          try {
            zc.on(ev, (p: any) => {
              try {
                (Array.isArray(p) ? p : p ? [p] : []).forEach((u) => {
                  if (!u || u.userId == null) return;
                  if (ev === 'user-removed') delete ZU[u.userId];
                  else ZU[u.userId] = Object.assign(ZU[u.userId] || {}, u);
                });
              } catch (e) {
                /* bỏ qua */
              }
              subs.forEach((f) => {
                try {
                  f();
                } catch (e) {
                  /* bỏ qua */
                }
              });
            });
          } catch (e) {
            /* bản SDK cũ */
          }
        });
        await zc.join(
          Object.assign({ signature: t.signature, meetingNumber: t.meetingNumber, password: t.password || '', userName: name }, t.zak ? { zak: t.zak } : {}),
        );
        /* Sau khi vào phòng: bật chế độ người nói (máy không hỗ trợ thì Zoom từ chối, giữ lưới) và ghim người kia.
         Người kia: người khác mình, không ở phòng chờ Zoom; ưu tiên người đang bật camera. Người vào, ra, bật camera thì chọn lại */
        const c0 = zc,
          pinT = { id: null, t: 0 };
        const pin = () => {
          if (zc !== c0) return;
          try {
            const me = zc.getCurrentUser(),
              L = (zc.getAttendeeslist() || []).filter((u: any) => u && me && u.userId !== me.userId && !u.bHold && !u.isHold);
            const o = L.find((u: any) => u.bVideoOn) || L[0];
            if (!o || !zc.addPin) return;
            /* Hỏi Zoom đang ghim ai (người dùng tự bỏ ghim, chủ trì làm nổi bật người khác thì ghim mất): chưa ghim đúng người thì ghim lại */
            let P = [];
            try {
              P = zc.getPinList ? zc.getPinList() || [] : pinT.id != null ? [pinT.id] : [];
            } catch (e) {
              P = [];
            }
            if (P[0] === o.userId) return;
            Promise.resolve(zc.addPin(o.userId))
              .then(() => {
                pinT.id = o.userId;
              })
              .catch(() => {
                /* bị từ chối (đang có người được làm nổi bật), lần đổi sau thử lại */
              });
          } catch (e) {
            /* bỏ qua */
          }
        };
        try {
          await Promise.resolve(zc.setViewType && zc.setViewType('speaker'));
        } catch (e) {
          /* iPhone, iPad: chỉ có lưới */
        }
        /* Có người vào, ra phòng Zoom: hỏi máy chủ ngay (không chờ tới nhịp kế tiếp) để trạng thái lượt hai bên đổi sớm */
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
            new MutationObserver(go).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
          } catch (e) {
            /* bỏ qua */
          }
          try {
            if (window.ResizeObserver) new ResizeObserver(go).observe(el);
          } catch (e) {
            /* bỏ qua */
          }
          trim(el);
          appAv(el); /* ResizeObserver: thu cột, xoay máy thì avatar đổi cỡ theo ô */
        }
        /* Mic, camera tự động: học viên vào là bật; Mentor bật khi phòng mình có người được gọi hoặc đang trong phòng, tắt khi trống */
        {
          let want: boolean | null = null,
            busy = 0,
            tries = 0,
            avFix = 0;
          const avT = setInterval(() => {
            if (zc !== c0 || !el.isConnected) {
              clearInterval(avT);
              return;
            }
            if (cfg().autoAV === false || busy) return;
            const d = read(),
              on = !ADM ? true : !!HB && d.list.some((x) => x.room === HB && (x.status === 'call' || x.status === 'in'));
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
                ADM ? 0 : 1200,
              );
            } /* chưa đổi được thì thử lại mỗi giây, tối đa 20 lần */
            /* Bấm xong mà 4 giây sau nút vẫn ở trạng thái cũ (bấm trượt) thì bấm lại một lần */
            else if (avFix > 0) {
              avFix--;
              if (avFix === 0 && camBtn(el, want)) {
                const b = camBtn(el, want);
                try {
                  b!.click();
                } catch (e) {
                  /* bỏ qua */
                }
              }
            }
          }, 1000);
        }
        ZCONN = 'Connected';
        try {
          zc.on('connection-change', (p: any) => {
            if (zc !== c0) return;
            ZCONN = String((p && p.state) || '');
            kick();
          });
        } catch (e) {
          /* bỏ qua */
        } /* Zoom đang nối lại: danh sách người không tin được (không báo máy chủ ai vắng) */
        pin();
        ['user-added', 'user-removed', 'user-updated'].forEach((ev) => {
          try {
            zc.on(ev, () => {
              clearTimeout(pinT.t);
              pinT.t = window.setTimeout(pin, 400);
              if (ev !== 'user-updated') kick();
            });
          } catch (e) {
            /* bỏ qua */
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
          /* bỏ qua */
        }
      };
      return c
        ? Promise.resolve()
            .then(() => c.leaveMeeting())
            .catch(() => {})
            .then(kill)
        : Promise.resolve(kill());
    },
    /* Khung Zoom đã thật sự vẽ ra trong trang (có hình, có kích thước) */
    shown: (el: HTMLElement | null) =>
      !!(el && el.isConnected && el.offsetHeight > 60 && el.querySelector('video, canvas, [class*="video"], [class*="Video"]')),
    on: () => !!zc,
    /* Chủ trì điều hành từ nút của app (không bấm trong giao diện Zoom): danh sách người trong cuộc họp và phòng chờ, cho vào, mời ra, tắt mic */
    me: () => {
      try {
        return zc ? zc.getCurrentUser() : null;
      } catch (e) {
        return null;
      }
    },
    conn: () => (zc ? ZCONN || 'Connected' : '') /* trạng thái nối của Zoom trên máy này: Connected / Reconnecting / Closed */,
    people: () => {
      if (!zc) return [];
      let me = null,
        L = [];
      try {
        me = zc.getCurrentUser();
      } catch (e) {
        /* bỏ qua */
      }
      try {
        L = (zc.getAttendeeslist() || []).slice();
      } catch (e) {
        L = [];
      }
      const ids: Record<string, number> = {};
      L.forEach((u?: any) => {
        ids[u.userId] = 1;
      });
      Object.keys(ZU).forEach((k) => {
        const u = ZU[k];
        if (!ids[u.userId]) L.push(u);
        else {
          const x = L.find((y: any) => y.userId === u.userId);
          if (x && u.bHold != null && x.bHold == null && x.isHold == null) x.bHold = u.bHold;
        }
      });
      return L.filter((u: any) => !me || u.userId !== me.userId).map((u: any) => ({
        id: u.userId,
        name: u.userName || u.displayName || '',
        hold: !!(u.isHold || u.bHold),
        muted: !!u.muted,
        host: !!u.isHost,
      }));
    },
    admit: (id: string) => (zc ? Promise.resolve().then(() => zc.admit(id)) : Promise.resolve()),
    expel: (id: string) => (zc ? Promise.resolve().then(() => zc.expel(id)) : Promise.resolve()),
    mute: (id: string) => (zc ? Promise.resolve().then(() => zc.mute(true, id)) : Promise.resolve()),
    muteAll: () => (zc ? Promise.resolve().then(() => zc.muteAll(true)) : Promise.resolve()),
    /* Người trong Zoom khớp với học viên trong hàng (theo tên học viên dùng khi vào phòng) */
    /* Khớp chắc chắn theo mã lượt trong tên ('… (4821)'): chỉ dùng kết quả này để tự cho vào */
    byCode: (code: string, list: any[]) => (code ? (list || []).find((u: any) => String(u.name || '').includes('(' + code + ')')) || null : null),
    match: (name: string, list: any[]) => {
      const n = (s: unknown) =>
        String(s || '')
          .normalize('NFC')
          .toLowerCase()
          .replace(/\s+/g, ' ')
          .trim();
      const k = n(name);
      return k ? (list || []).find((u: any) => n(u.name) === k || n(u.name).startsWith(k + ' ')) || null : null;
    },
  };
})();
