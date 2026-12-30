import type { HangCho, LuotCho, PhongTruc } from './kieu';
import { A, KEY, cfg, tx } from './gio';
import { VAO, roomsAll, rooms, roomLabel, liveNow, askTxt, shut, mine, lastMine, read, subs, poll } from './hang-cho';
import { DEV } from './thiet-bi';
import { tabKey, tabSet, tabOther, tabRing } from './tab';
import { ac, CHIME, clip, stopRing, ring } from './chuong';

/* Chỉ chạy ở app học viên; trang quản trị, Cổng Mentor không gọi (index.ts) */
export function batBaoLuot() {
  /* ---------- Báo đến lượt: hộp lớn giữa màn hình ở mọi trang, chuông lặp lại, rung, nháy tiêu đề tab, thông báo hệ thống khi đang ở tab khác ---------- */
  /* Trình duyệt chỉ cho phát tiếng sau khi người dùng bấm vào trang: mở sẵn bộ âm thanh ở lần bấm đầu tiên */
  addEventListener('pointerdown', ac, { once: true, capture: true });
  let shutK = '',
    leftK = '',
    bar: HTMLElement | null = null,
    pop: HTMLElement | null = null,
    lastCall = '',
    hid = '',
    base = '',
    flip = 0,
    autoGo = false,
    noti: Notification | null = null,
    eng = '',
    loiAt = 0;
  /* Học viên đã bấm Vào phòng (đang mở Zoom) thì thôi mọi lời nhắc đến lượt: hộp báo, chuông, nháy tab, thanh báo, thông báo máy,
     kể cả khi Mentor gọi lại lần sau trong lúc Zoom còn đang nối (anh yêu cầu 17/12/2026). Lỗi vào phòng thì trang Hỏi Mentor gọi engage('') để nhắc lại */
  const engage = (id: string) => {
    if (!id && eng) {
      /* vào phòng lỗi: nhắc lại như chưa bấm (nhịp ackAt gửi trước lúc lỗi có thể về máy chủ trễ vài giây) */ loiAt = Date.now() + 2000;
      hid = '';
      tabSet('vao', '');
      try {
        localStorage.removeItem('itts-mq-an');
      } catch (x) {
        /* bỏ qua */
      }
    }
    eng = id || '';
    if (eng) {
      tabSet('vao', eng);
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
        /* bỏ qua */
      }
      noti = null;
    }
  };
  const unflash = () => {
    if (base) {
      document.title = base;
      base = '';
    }
  };
  const closePop = () => {
    if (pop) {
      pop.remove();
      pop = null;
    }
  };
  /* Lượt này đang được vào phòng: ở tab này, ở tab khác, hoặc ở máy khác cùng tài khoản (máy chủ ghi ackAt mỗi 8 giây trong lúc Zoom đang nối).
     Tab này vừa vào lỗi (loiAt) thì chỉ tính lần vào mới hơn, để còn nhắc lại */
  function dangVao(e: LuotCho) {
    return eng === e.id || tabOther('vao', e.id) || (+e.ackAt! > loiAt + 1000 && +e.ackAt! >= e.callAt! - 1000 && Date.now() - e.ackAt! < 15000);
  }
  VAO.dang = dangVao;
  /* Bấm Vào phòng hay đóng hộp báo: tắt luôn tiếng đang đọc dở, và các tab khác cũng thôi báo lần gọi này */
  const an = () => {
    hid = lastCall;
    stopRing();
    closePop();
    try {
      localStorage.setItem('itts-mq-an', hid);
    } catch (x) {
      /* bỏ qua */
    }
  };
  const daAn = (key: string) => {
    if (hid !== key) {
      try {
        if (localStorage.getItem('itts-mq-an') === key) {
          hid = key;
          stopRing();
        }
      } catch (x) {
        /* bỏ qua */
      }
    }
    return hid === key;
  };
  const go = () => {
    an();
    if (/^#\/hoi-mentor/.test(A.loc.hash)) {
      const b = document.querySelector<HTMLElement>('[data-mqa="enter"]');
      if (b) b.click();
    } else {
      autoGo = true;
      A.loc.hash = '#/hoi-mentor';
    }
  };
  document.addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest && (ev.target as Element).closest<HTMLElement>('[data-mqal]');
    if (!b) return;
    ev.preventDefault();
    if (b.dataset.mqal === 'go') go();
    else {
      an();
      loop();
    }
  });
  document.addEventListener('keydown', (ev) => {
    if (pop && ev.key === 'Escape') {
      an();
      loop();
    }
  });
  const popHTML = (
    e: LuotCho,
    r: PhongTruc | undefined,
    left: number,
  ) => `<section class="dlg dlg-mqcall" role="alertdialog" aria-modal="true" aria-labelledby="mqal-t" aria-describedby="mqal-d">
      <button class="dlg-x" data-mqal="hide" aria-label="${A.esc(tx('alHide'))}">×</button>
      <div class="mup-head flex items-center gap-3">${A.cam ? A.cam('combo', 72) : ''}<div class="cb-badge self-center text-13">${A.icon.bell(14)} ${A.esc(tx('cbTitle'))}</div></div>
      <h2 id="mqal-t">${A.esc(tx('cTitle', { room: roomLabel(r) }))}</h2>
      <div class="mqal-cd flex flex-col items-center justify-center w-30 h-30 rounded-[50%] bg-redT text-redI" aria-hidden="true"><b data-mqal-cd>${left}</b><small>${A.esc(tx('alSecs'))}</small></div>
      <p class="muted" id="mqal-d">${A.esc(tx('alText', { s: left, n: e.calls, m: +cfg().maxCalls! || 2 }))}</p>
      <div class="dlg-acts"><button class="btn b-r mqal-go text-18 px-6.5 py-3.5 min-h-13.5" data-mqal="go">${A.icon.video(20)} ${A.esc(tx('cEnter'))}</button></div>
      <small class="muted text-13">${A.esc(tx(DEV.mic === 'ok' ? 'alReady' : 'alNoMic'))}</small></section>`;
  const loop = () => {
    poll();
    let d;
    try {
      d = read();
    } catch (e) {
      return;
    }
    const e = mine(d),
      onPage = /^#\/hoi-mentor/.test(A.loc.hash);
    if (e && e.status === 'call') {
      const key = e.id + ':' + e.calls,
        r = rooms().find((x) => x.id === e.room) || undefined;
      const left = Math.max(0, Math.ceil(((+cfg().callSecs! || 30) * 1000 - (Date.now() - e.callAt!)) / 1000));
      if (key !== lastCall) {
        lastCall = key;
        if (document.hidden && DEV.noti === 'ok' && !dangVao(e)) {
          try {
            closeNoti();
            const n = (noti = new Notification(tx('cbTitle'), {
              body: tx('cbSub', { room: roomLabel(r), s: left, n: e.calls, m: +cfg().maxCalls! || 2 }),
              tag: 'itts-mq',
              requireInteraction: true,
            }));
            n.onclick = () => {
              window.focus();
              n.close();
              A.loc.hash = '#/hoi-mentor';
            };
          } catch (x) {
            /* bỏ qua */
          }
        }
      }
      if (eng === e.id) tabSet('vao', eng); /* nhịp cho các tab khác biết */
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
        /* Đọc câu gọi một lần, sau đó nhắc bằng tiếng chuông mỗi ringSecs giây (trước 24/12/2026 là 4 giây: một lần gọi kêu tới 7 tiếng) cho tới khi học viên bấm Vào phòng hoặc ẩn hộp báo.
         Chỉ một tab kêu; tab chưa được phép phát tiếng thì nhường tab khác */
        daAn(key);
        {
          const C = hid !== key && ac(),
            keu = C && C.state === 'running',
            rung = !!C && !keu && !document.hidden;
          /* chưa phát được tiếng: trang đang mở trước mắt vẫn rung theo nhịp */ if (keu || rung) {
            const n = tabRing(key, Math.max(6, +cfg().ringSecs! || 10) * 1000),
              lastC = e.calls! > 1 && e.calls! >= (+cfg().maxCalls! || 2);
            if (n >= 0) ring(!n && (e.calls! <= 1 || lastC), lastC);
          }
        }
        if (!base || (document.title !== base && !document.title.startsWith('(!)'))) base = document.title;
        flip++;
        document.title = flip % 2 ? '(!) ' + tx('alTab') : base;
        const inSdk = onPage && document.querySelector('.mq-zhost');
        if (hid !== key && !inSdk) {
          if (!pop) {
            pop = document.createElement('div');
            pop.className = 'dlg-back mq-alert';
            document.body.appendChild(pop);
            pop.innerHTML = popHTML(e, r, left);
            const f = pop.querySelector<HTMLElement>('.mqal-go');
            if (f) f.focus();
          } else {
            const c = pop.querySelector('[data-mqal-cd]');
            if (c) c.textContent = String(left);
            const p = pop.querySelector('#mqal-d');
            if (p) p.textContent = tx('alText', { s: left, n: e.calls, m: +cfg().maxCalls! || 2 });
          }
        } else closePop();
        if (!onPage && !pop) {
          if (!bar) {
            bar = document.createElement('div');
            bar.className = 'mq-callbar';
            bar.setAttribute('role', 'alert');
            document.body.appendChild(bar);
          }
          bar.innerHTML = `<span class="w-10 h-10 rounded-[50%] grid place-items-center bg-acT text-acI flex-none">${A.icon.bell(20)}</span><span class="mq-cb-tx flex flex-col flex-1 min-w-0"><b>${A.esc(tx('cbTitle'))}</b><small>${A.esc(tx('cbSub', { room: roomLabel(r), s: left, n: e.calls, m: +cfg().maxCalls! || 2 }))}</small></span><button class="btn btn-sm b-r" data-mqal="go">${A.esc(tx('cbBtn'))}</button>`;
        } else if (bar) {
          bar.remove();
          bar = null;
        }
      }
    } else {
      if (lastCall) stopRing(); /* lượt đã vào phòng hay đã chuyển: tắt tiếng gọi còn đang đọc */
      closePop();
      unflash();
      closeNoti();
      if (bar) {
        bar.remove();
        bar = null;
      }
      if (!e || e.status !== 'in') {
        if (eng) tabSet('vao', '');
        eng = '';
      }
      /* Hết lần gọi mà chưa vào: tắt chuông, đóng hộp báo ngay và báo rõ lượt đã chuyển cho người kế tiếp (một lần cho mỗi lượt) */
      const lm = lastMine(d),
        lk = lastCall.split(':')[0];
      if (lk && lm && lm.id === lk && lm.status === 'skip' && lm.endWhy === 'nocall') {
        stopRing();
        if (!onPage && A.toast)
          A.toast(tx('nNoCall', { n: +cfg().maxCalls! || 2 }), {
            type: 'warn',
            long: true,
            key: 'mq-nocall',
          }); /* ở trang Hỏi Mentor đã có dòng báo ngay trong trang */
      }
      if (lk && (!lm || lm.id !== lk || lm.status !== 'call')) lastCall = '';
      /* Mentor kết thúc ca khi mình đang chờ: báo một lần, có chuông. Trang Hỏi Mentor có dòng báo kèm nút; ở trang khác thì thẻ có nút mở trang */
      const tellShut = (t: string) => {
        clip(CHIME);
        if ((!onPage || scrollY > 300) && A.toast)
          A.toast(t, {
            type: 'warn',
            long: true,
            key: 'mq-shut',
            action: onPage
              ? undefined
              : {
                  label: tx('tSee'),
                  fn: () => {
                    A.loc.hash = '#/hoi-mentor';
                  },
                },
          });
      };
      if (e && shut(e) && liveNow().length) {
        if (shutK !== e.id + e.want) {
          shutK = e.id + e.want;
          tellShut(tx('wShut', { room: roomLabel(roomsAll().find((x) => x.id === e.want)) }));
        }
      }
      if (e) leftK = e.id;
      else if (leftK) {
        if (lm && lm.id === leftK && lm.status === 'left' && lm.endWhy === 'closed')
          tellShut(tx(A.mq.noQ(lm.text) ? 'nClosedNo' : 'nClosed', { next: askTxt() }));
        leftK = '';
      }
    }
    /* Mentor vừa gửi lời dặn hoặc tài liệu: báo một lần (lần đầu chỉ ghi mốc, không báo việc cũ) */
    try {
      /* Đang trong phòng: tài liệu, bài luyện hiện ngay ở cột công cụ cạnh video, không bật thông báo có nút dẫn ra khỏi trang phòng */
      const inRm = (() => {
        const m0 = mine(d);
        return !!(m0 && m0.status === 'in' && document.querySelector('.mq-tools'));
      })(); /* chỉ khi cột công cụ đang hiện; F5, Zoom lỗi thì vẫn báo */
      if (A.mhwSync)
        A.mhwSync(
          d.list.concat(d.hist).filter((x) => x.me && x.hw && x.hw.t),
          (h, x) =>
            inRm
              ? null
              : A.toast(tx('hwNew', { who: x.noteBy || 'Mentor', dang: ((A.QTYPES || {})[h.t] || {}).name || '' }), {
                  type: 'info',
                  long: true,
                  action: {
                    label: tx('tSee'),
                    fn: () => {
                      A.loc.hash = A.url.practice();
                    },
                  },
                }),
        );
      const got = d.list.concat(d.hist).filter((x) => x.me && x.noteAt && (x.tip || (x.docs || []).length)),
        top = got.reduce((m, x) => (x.noteAt! > m.noteAt! ? x : m), { noteAt: 0 } as LuotCho);
      const seen = +localStorage.getItem('itts-mq-tipseen')! || 0;
      if (top.noteAt! > seen) {
        localStorage.setItem('itts-mq-tipseen', String(top.noteAt));
        if (seen && !inRm)
          A.toast(tx('tipNew', { who: top.noteBy || 'Mentor' }), {
            type: 'info',
            long: true,
            action: {
              label: tx('tSee'),
              fn: () => {
                A.loc.hash = A.url.mentor();
              },
            },
          });
      } else if (!seen) localStorage.setItem('itts-mq-tipseen', '1');
    } catch (x) {
      /* bỏ qua */
    }
    if (onPage && autoGo) {
      const b = document.querySelector<HTMLElement>('[data-mqa="enter"]');
      if (b) {
        autoGo = false;
        b.click();
      } else if (!e || e.status !== 'call') autoGo = false;
    }
    ngheGiay.forEach((f) => f(d));
  };
  /* Trang Hỏi Mentor đang mở (next/man/hoi-mentor) nghe nhịp mỗi giây; trả về hàm thôi nghe */
  const ngheGiay = new Set<(d: HangCho) => void>(),
    moiGiay = (f: (d: HangCho) => void) => {
      ngheGiay.add(f);
      return () => ngheGiay.delete(f);
    };
  Object.assign(A.mq, { ring, engage, stopRing, moiGiay });
  setInterval(loop, 1000);
  addEventListener('storage', (ev) => {
    if (ev.key === KEY || ev.key === 'itts-mq-an' || ev.key === tabKey('vao')) loop();
  });
  subs.push(loop);
}
