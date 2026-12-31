import { A } from '../gio';
import { K, S, esc } from './trang-thai';

/* Cỡ và chỗ của khung nổi do Mentor kéo (anh 17/12/2026: "cho phép kéo để zoom", mặc định to tới mép trái cột hồ sơ), nhớ trên máy này */
export const MQDK = 'itts-mq-dock',
  mqDK = () => K.readJSON(MQDK, {});
/* Đặt cỡ, chỗ cho khung nổi: W bề ngang hiển thị (mặc định: máy tính rộng tới mép trái cột phải, điện thoại 62% màn), r/b cách mép phải/dưới.
     Thanh kéo (mqDockBar) dính ngay trên khung, cùng bề ngang; các tay nắm góc, cạnh phủ đúng chỗ khung */
export const mqDkBarH = () => (A.rongMan() > 900 ? 36 : 44);
export function mqDockFit(el: HTMLElement, o?: any) {
  const w0 = parseFloat(el.style.width) || el.offsetWidth || 640,
    h0 = el.offsetHeight || 360,
    D = Object.assign(mqDK(), o || {}),
    wide = A.rongMan() > 900;
  /* Trang quản trị thu cỡ cả giao diện (Cỡ hiển thị, vd. 90%): đổi số đo trên màn sang đơn vị CSS của trang */
  const sb = document.body.getBoundingClientRect(),
    z = document.body.offsetWidth && sb.width ? sb.width / document.body.offsetWidth : 1,
    vw = innerWidth / z,
    vh = innerHeight / z;
  const side = wide && document.querySelector<any>('.mqs-side'),
    sl = side ? side.getBoundingClientRect().left / z : 0;
  const def = wide ? (sl > 200 ? vw - sl - 20 : 480) : vw * 0.62,
    barH = mqDkBarH();
  const k = Math.max(0.2, Math.min(1.5, Math.max(200, Math.min(vw - 16, D.w || def)) / w0, (vh * (wide ? 0.8 : 0.6)) / h0, (vh - barH - 16) / h0));
  const W = w0 * k,
    H = h0 * k,
    r = Math.max(8, Math.min(vw - W - 8, D.r != null ? D.r : wide ? 20 : 12)),
    b = Math.max(8, Math.min(vh - H - barH - 8, D.b != null ? D.b : wide ? 20 : 12));
  el.style.setProperty('--dk', k.toFixed(3));
  el.style.right = r + 'px';
  el.style.bottom = b + 'px';
  if (S.mqDockBar) Object.assign(S.mqDockBar.style, { right: r + 'px', bottom: b + 'px', width: Math.round(W) + 'px', height: Math.round(H + barH) + 'px' });
  /* Chừa chỗ dưới nội dung (không đệm vào body: thanh menu trái dính theo khung trang, đệm body làm menu hụt giữa chừng khi cuộn tới cuối) */
  const de = document.documentElement;
  de.classList.add('mq-docked');
  de.style.setProperty('--mqdkpad', Math.round(H + b + barH + 24) + 'px');
  return { W, H, r, b, w0, vw, vh, barH };
}
/* Khung nổi (anh 17/12/2026: "thường người ta chỉ cần để ở góc hoặc cạnh của video"): kéo thanh trên để di chuyển, kéo góc hoặc cạnh để đổi cỡ (giữ tỉ lệ),
     điện thoại chụm hai ngón để đổi cỡ; nút Về khung trên thanh. Thanh và tay nắm nằm ngoài phần tử Zoom, đè lên trên nên Zoom không nuốt mất thao tác kéo */
export const MQDH = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
export const mqDkSave = (o: any) => {
  if (o)
    try {
      localStorage.setItem(MQDK, JSON.stringify(Object.assign(mqDK(), o)));
    } catch (er) {
      /* bỏ qua */
    }
};
/* Đổi cỡ từ tay nắm h (n, s, e, w hoặc góc) với độ dời dx, dy tính từ lúc bấm (st): giữ nguyên cạnh đối diện */
export function mqDkSize(st: any, h: string, dx: number, dy: number) {
  const ar = st.H / st.W,
    c = [];
  if (h.includes('e')) c.push(st.W + dx);
  if (h.includes('w')) c.push(st.W - dx);
  if (h.includes('s')) c.push((st.H + dy) / ar);
  if (h.includes('n')) c.push((st.H - dy) / ar);
  const w = Math.max(
      200,
      c.reduce((m, x) => (Math.abs(x - st.W) > Math.abs(m - st.W) ? x : m), st.W),
    ),
    H2 = w * ar,
    o: any = { w };
  o.r = h.includes('e') ? st.r - (w - st.W) : st.r;
  o.b = h.includes('s') ? st.b - (H2 - st.H) : st.b;
  return o;
}
export function mqDockUi(on: boolean) {
  if (!on) {
    if (S.mqDockBar) {
      S.mqDockBar.remove();
      S.mqDockBar = null;
    }
    return;
  }
  if (S.mqDockBar) return;
  const I = A.icon || {},
    T = (k: string) => esc(A.mq.tx(k)),
    rr = A.mq.rooms().find((x: any) => x.id === S.mqHostRoom);
  S.mqDockBar = document.createElement('div');
  S.mqDockBar.className = 'mq-dock-ui';
  S.mqDockBar.innerHTML =
    `<div class="mq-dk-top pointer-events-auto absolute left-0 right-0 top-0 h-9 flex items-center gap-2 pr-1 pl-3 py-0 [border-radius:16px_16px_0_0] bg-[#2A2D36] text-[#C9CCD6] cursor-grab [touch-action:none] select-none focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:-2px] max-900:h-11" data-dk="move" tabindex="0" role="group" title="${T('mqDockMove')}" aria-label="${T('mqDockMove')}">${I.move ? I.move(15) : ''}<span class="flex-1 min-w-0 text-13 font-semibold text-[#E9EAF0] overflow-hidden text-ellipsis whitespace-nowrap">${esc(rr ? A.mq.roomName(rr) : '')}</span><button type="button" class="mq-dk-b" data-dk="back" title="${T('mqDockBack')}">${I.video ? I.video(16) : ''}<span>${T('mqDockBackS')}</span></button></div>` +
    MQDH.map(
      (h) =>
        `<span class="mq-dk-h pointer-events-auto absolute [touch-action:none] z-1 ${h}" data-h="${h}" title="${T('mqDockSize')}" aria-hidden="true"></span>`,
    ).join('');
  document.body.appendChild(S.mqDockBar);
  S.mqDockBar.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest<HTMLElement>('[data-dk="back"]')) return;
    const s = document.getElementById('mq-zslot');
    if (s) s.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  S.mqDockBar.addEventListener('pointerdown', (e) => {
    if (e.button || (e.target as HTMLElement).closest<HTMLElement>('[data-dk="back"]')) return;
    const hd = (e.target as HTMLElement).closest<HTMLElement>('[data-h]'),
      mv = !hd && (e.target as HTMLElement).closest<HTMLElement>('[data-dk="move"]'),
      el = S.mqZ.el;
    if ((!hd && !mv) || !el) return;
    e.preventDefault();
    const tg = (hd || mv) as HTMLElement;
    tg.setPointerCapture && tg.setPointerCapture(e.pointerId);
    const st = mqDockFit(el),
      x0 = e.clientX,
      y0 = e.clientY,
      z = st.vw ? innerWidth / st.vw : 1;
    let last: any = null;
    document.documentElement.classList.add('mq-dk-drag');
    document.documentElement.style.setProperty('--mqdkcur', getComputedStyle(tg).cursor);
    const move = (ev: any) => {
      const dx = (ev.clientX - x0) / z,
        dy = (ev.clientY - y0) / z;
      const f = mqDockFit(el, hd ? mqDkSize(st, hd.dataset.h || '', dx, dy) : { r: st.r - dx, b: st.b - dy });
      last = hd ? { w: Math.round(f.W), r: f.r, b: f.b } : { r: f.r, b: f.b };
    };
    const up = () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      document.documentElement.classList.remove('mq-dk-drag');
      mqDkSave(last);
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  });
  /* Bàn phím trên thanh: mũi tên di chuyển, + / - đổi cỡ (Shift: bước lớn) */
  S.mqDockBar.addEventListener('keydown', (e) => {
    const el = S.mqZ.el;
    if (!el || !(e.target as HTMLElement).closest<HTMLElement>('[data-dk="move"]') || (e.target as HTMLElement).closest<HTMLElement>('button')) return;
    const st = mqDockFit(el),
      d = e.shiftKey ? 40 : 12;
    const o = {
      ArrowLeft: { r: st.r + d },
      ArrowRight: { r: st.r - d },
      ArrowUp: { b: st.b + d },
      ArrowDown: { b: st.b - d },
      '+': { w: st.W + d },
      '=': { w: st.W + d },
      '-': { w: st.W - d },
    }[e.key];
    if (!o) return;
    e.preventDefault();
    const f = mqDockFit(el, o);
    mqDkSave('w' in o ? { w: Math.round(f.W) } : { r: f.r, b: f.b });
  });
}
export const mqInDock = (t: any) => t && t.closest && t.closest('.mq-dock,.mq-dock-ui');
export const mqTDist = (ts: TouchList) => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
export const mqPinchEnd = (e: any) => {
  if (!S.mqPinch || e.touches.length >= 2) return;
  if (S.mqPinch.on) mqDkSave(S.mqPinch.last);
  S.mqPinch = null;
};
/* Lần làm mới trang (A.morph) xóa style của khung gốc, nên chiều cao giữ chỗ lưu ở mqDockH và đặt lại mỗi lần gọi */
export const mqDkUnpad = () => {
  const de = document.documentElement;
  de.classList.remove('mq-docked');
  de.style.removeProperty('--mqdkpad');
};
/* Chiều cao thanh điều khiển cho khung phòng tính theo (--mqbh). Trừ khối báo trong thanh (học viên vắng, sắp hết ca) để khung không giật giữa cuộc gọi */
export const mqDoThanh = () => {
  const b = document.querySelector<HTMLElement>('.mqc-bar');
  if (!b) return;
  let h = b.offsetHeight;
  b.querySelectorAll<HTMLElement>('.mqs-gone').forEach((x) => {
    h -= x.offsetHeight + 12;
  });
  document.documentElement.style.setProperty('--mqbh', h + 'px');
};
export function mqDock(force?: boolean) {
  const el = S.mqZ.el,
    s = document.getElementById('mq-zslot');
  if (!el || !el.isConnected) {
    if (S.mqDockH || document.documentElement.classList.contains('mq-docked')) {
      mqDkUnpad();
      S.mqDockH = 0;
    }
    mqDockUi(false);
    return;
  }
  const was = el.classList.contains('mq-dock');
  let on = false;
  if (S.mqZ.st === 'on' && s && el.parentNode === s && K.route === 'mentorq') {
    const r = s.getBoundingClientRect(),
      /* thanh điều khiển nằm dưới khung nên chỉ tính phần thanh trên cùng của trang che mất */
      bb = document.querySelector<any>('.qtr-top'),
      top = bb ? Math.max(0, bb.getBoundingClientRect().bottom) : 0;
    on = r.bottom < top + (was ? 140 : 100);
  }
  if (on && !was) {
    S.mqDockH = s!.offsetHeight;
    el.style.width = el.offsetWidth + 'px';
  }
  if (on && s!.style.minHeight !== S.mqDockH + 'px') s!.style.minHeight = S.mqDockH + 'px';
  if (on === was) {
    if (on && force) mqDockFit(el);
    return;
  }
  if (!on) {
    if (s) s.style.minHeight = '';
    ['width', 'right', 'bottom'].forEach((k) => el.style.removeProperty(k));
    mqDkUnpad();
    S.mqDockH = 0;
  }
  el.classList.toggle('mq-dock', on);
  mqDockUi(on);
  if (on) mqDockFit(el);
  if (on) {
    el.title = A.mq.tx('mqDockBack');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', A.mq.tx('mqDockBack'));
  } else {
    el.removeAttribute('title');
    el.removeAttribute('role');
    el.removeAttribute('tabindex');
    el.removeAttribute('aria-label');
  }
}
export const mqDockGo = (e: any) => {
  const d = e.target.closest && e.target.closest('.mq-dock');
  if (!d) return;
  const ui = e.target.closest('button,a,input,select,textarea,[role=button],[role=menuitem],[role=menu],[role=dialog],li');
  if (ui && ui !== d) return;
  const s = document.getElementById('mq-zslot');
  if (s) s.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  /* Một ngón trên video vẫn cuộn trang, vuốt trong Zoom như thường; chỉ khi hai ngón thật sự chụm/mở (lệch hơn 8px) mới chặn và đổi cỡ khung */
  document.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 2 || !S.mqZ.el || !S.mqZ.el.classList.contains('mq-dock') || ![...e.touches].every((t) => mqInDock(t.target))) return;
      const st = mqDockFit(S.mqZ.el!);
      S.mqPinch = { d0: mqTDist(e.touches), st, last: null, on: false };
    },
    { capture: true, passive: true },
  );
  document.addEventListener(
    'touchmove',
    (e) => {
      if (!S.mqPinch || e.touches.length !== 2 || !S.mqZ.el) return;
      if (!S.mqPinch.on && Math.abs(mqTDist(e.touches) - S.mqPinch.d0) < 8) return;
      S.mqPinch.on = true;
      e.preventDefault();
      e.stopPropagation();
      const f = mqDockFit(S.mqZ.el, { w: Math.max(200, S.mqPinch.st.W * (mqTDist(e.touches) / S.mqPinch.d0)) });
      S.mqPinch.last = { w: Math.round(f.W) };
    },
    { capture: true, passive: false },
  );
  document.addEventListener('touchend', mqPinchEnd, true);
  document.addEventListener('touchcancel', mqPinchEnd, true);
  addEventListener(
    'scroll',
    () => {
      if (!S.mqDockRaf)
        S.mqDockRaf = requestAnimationFrame(() => {
          S.mqDockRaf = 0;
          mqDock();
        });
    },
    { passive: true },
  );
  addEventListener('resize', () => {
    mqDoThanh();
    mqDock(true);
  });
  setInterval(() => {
    if (S.mqZ.el || S.mqDockH || S.mqDockBar || document.documentElement.classList.contains('mq-docked')) mqDock();
  }, 1000);
  document.addEventListener('click', mqDockGo, true);
  document.addEventListener('keydown', (e: any) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('mq-dock')) {
      e.preventDefault();
      mqDockGo(e);
    }
  });
}
