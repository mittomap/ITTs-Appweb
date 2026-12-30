import { A } from '../gio';
import { mqNm, mqZOpen } from './phong';
import { esc, K, S, PORTAL, mqSS } from './trang-thai';
import { mqEndTry, mqShKeep, mqShSet, mqEndAsk, mqShiftMark, mqByeSum, mqOtOut, mqGoLive, mqShiftClear } from './ca-truc';
import { mqAlert, mqHush, mqUnlock, mqPlay, MQ_CHIME, mqVoiceFile } from './tieng';
import { teamLoad, teamLive, teamSave, newCode, portalUrl } from './doi-ngu';
import { mqND, mqNoteSave, mqDkClear, mqDraft, mqWeakest, MQT, mqTypeAvail, mqNdKeep, mqAutoSave, dkSet } from './ghi-chu';
import { mpTok, mpLoad } from './cong';
import { mqCfgSync, mqAnsD } from './cai-dat';

/* Việc của các nút data-a bắt đầu bằng mq, mp, mt (Điều hành buổi, Cổng Mentor, Tài khoản Mentor). admin.js nghe bấm rồi chuyển sang đây */
export function bam(a: string, b: any) {
  /* Tên người trong Zoom (bỏ mã lượt) cho chữ xác nhận cạnh nút vừa bấm */
  const zNm = () => {
    if (b.dataset.name) return mqNm(b.dataset.name);
    const u = A.mq.zoom.people().find((x: any) => String(x.id) === String(b.dataset.uid));
    return u ? mqNm(u.name) : '';
  };
  if (a === 'mqzadmit' && b.dataset.odd) {
    A.dialog({
      title: 'Cho ' + esc(mqNm(b.dataset.name) || 'người này') + ' vào phòng?',
      html: '<p class="qtr-mute">Người này không có trong hàng chờ (tên không có mã lượt). Chỉ cho vào khi bạn chắc là học viên đang tới lượt.</p>',
      ok: 'Cho vào',
      cancel: 'Hủy',
      cls: 'dlg-sm',
    }).then((ok) => {
      if (ok)
        A.mq.zoom
          .admit(+b.dataset.uid)
          .then(() => {
            A.toast(A.mq.tx('zAdmitted', { name: zNm() }), 'ok');
            setTimeout(K.rerender, 600);
          })
          .catch(() => A.toast('Chưa cho vào được', 'err'));
    });
    return;
  }
  if (a === 'mqzadmit') {
    A.mq.zoom
      .admit(+b.dataset.uid)
      .then(() => {
        A.toast(A.mq.tx('zAdmitted', { name: zNm() }), 'ok');
        setTimeout(K.rerender, 600);
      })
      .catch(() => A.toast('Chưa cho vào được', 'err'));
    return;
  }
  if (a === 'mqzmute') {
    A.mq.zoom
      .mute(+b.dataset.uid)
      .then(() => {
        A.toast(A.mq.tx('zMuted', { name: zNm() }), 'ok');
        setTimeout(K.rerender, 600);
      })
      .catch(() => A.toast('Chưa tắt được mic', 'err'));
    return;
  }
  if (a === 'mqzmuteall') {
    A.mq.zoom
      .muteAll()
      .then(() => {
        A.toast(A.mq.tx('zMutedAll'), 'ok');
        setTimeout(K.rerender, 600);
      })
      .catch(() => A.toast('Chưa tắt được mic', 'err'));
    return;
  }
  if (a === 'mqzexpel') {
    A.dialog({
      title: 'Mời ' + esc(mqNm(b.dataset.name) || 'người này') + ' ra khỏi cuộc họp?',
      html: '<p class="qtr-mute">Người này rời phòng ngay. Muốn kết thúc lượt trong hàng chờ thì bấm Xong lượt ở thẻ phòng.</p>',
      ok: 'Mời ra',
      cancel: 'Hủy',
      cls: 'dlg-sm',
    }).then((ok) => {
      if (ok)
        A.mq.zoom
          .expel(+b.dataset.uid)
          .then(() => {
            A.toast(A.mq.tx('zExpelled', { name: zNm() }), 'ok');
            setTimeout(K.rerender, 600);
          })
          .catch(() => A.toast('Chưa mời ra được', 'err'));
    });
    return;
  }
  if (a === 'mqzleave') {
    A.mq.zoom.leave();
    if (S.mqZ.el) S.mqZ.el.remove();
    S.mqZ = { st: '' };
    return K.rerender();
  }
  if (a === 'mpbye') {
    S.mqBye = null;
    K.render();
    const i = K.root.querySelector<any>('#mp-code');
    if (i) i.focus();
    return;
  }
  if (a === 'mqshend') return mqEndTry();
  if (a === 'mqshkeep') {
    mqShKeep();
    mqShSet(null);
    A.toast(A.mq.tx('mKeepDone'), 'ok');
    return;
  }
  if (a === 'mqlive') {
    if (b.dataset.on !== '1' && !S.mqAutoWhy && !b.dataset.sure && mqEndAsk()) return mqEndTry();
    const on = b.dataset.on === '1',
      room = S.mqHostRoom,
      nm = PORTAL ? S.ME && S.ME.name : ((document.getElementById('mq-by') as any) || {}).value;
    if (on) {
      const v = String(nm || '').trim();
      if (!v) {
        A.toast('Nhập tên hiển thị của bạn trước, vd. Thầy Danh', 'warn');
        const f = document.getElementById('mq-by');
        if (f) f.focus();
        return;
      }
      localStorage.setItem(A.mq.BYK, v.slice(0, 60));
    }
    const why = on ? '' : S.mqAutoWhy;
    if (!on) mqShiftMark(why ? { why, at: Date.now() } : null);
    S.mqAutoWhy = '';
    if (!on) {
      if (S.mqZ.st === 'on') {
        A.mq.zoom.leave();
        if (S.mqZ.el) S.mqZ.el.remove();
        S.mqZ = { st: '' };
      }
    }
    if (!on) mqByeSum();
    A.mq.setLive(room, on).then((res: any) => {
      if (res.ok && why)
        mqAlert(A.mq.tx('mAutoIdle', { time: A.mq.hm(Date.now()), who: A.mq.tx('mAutoYou') }), {
          long: true,
          key: 'mq-autoend',
        }); /* tự kết thúc: báo cả khi đang ở tab khác */
      else
        A.toast(
          res.ok ? (on ? 'Đã vào trực: phòng mở với học viên' : 'Đã kết thúc ca: phòng tắt với học viên') : res.error || 'Chưa gửi được lên máy chủ, thử lại',
          res.ok ? 'ok' : { type: 'err', long: true },
        );
      if (res.ok && !on && mqOtOut()) return;
      /* Cổng Mentor: xong ca là đăng xuất, về thẻ nhập mã */ K.rerender();
    });
    return;
  }
  if (a === 'mqzopen') {
    mqHush();
    mqUnlock();
    mqZOpen(false);
    return;
  }
  if (a === 'mqsnd') {
    mqUnlock();
    setTimeout(() => {
      if (S.mqSnd === 'ok') {
        A.toast('Đã bật âm thanh. App sẽ đổ chuông khi có học viên');
        mqPlay(MQ_CHIME);
      } else A.toast('Trình duyệt vẫn chặn tiếng. Bấm biểu tượng cạnh địa chỉ trang, cho phép Âm thanh rồi thử lại');
    }, 600);
    return;
  }
  /* Vào trực: máy chủ chọn phòng trống đầu tiên; xin quyền thông báo (để báo khi đang ở tab khác) và tự mở Zoom */
  if (a === 'mqgo') {
    mqGoLive(b);
    return;
  }
  if (a === 'mpgo') {
    A.loc.hash = b.getAttribute('href').split('#').pop();
    mqGoLive(null);
    return;
  } /* Tổng quan của Mentor: bấm một lần là vào trực, không phải bấm lại ở trang sau */

  if (a === 'mqkick') {
    const room = b.dataset.room,
      by = b.dataset.by || 'Mentor',
      rr = A.mq.rooms().find((x: any) => x.id === room);
    A.dialog({
      title: 'Mời ' + esc(by) + ' ra và khóa tài khoản?',
      html: `<p class="qtr-mute">${esc(by)} rời ${esc(rr ? A.mq.roomLabel(rr) : room)} ngay và không vào trực lại được. Học viên đang gặp về lại đầu hàng chờ, giữ nguyên thời gian còn lại.</p><p class="qtr-mute">Mã đăng nhập của ${esc(by)} hết vào được ngay, Cổng Mentor của người này tự đăng xuất. Nếu người này đang vào bằng mã dùng thử thì mã dùng thử cũng bị tắt. Mở lại sau: thẻ Tài khoản, bật Đang dùng cho ${esc(by)}; nghi lộ mã thì tạo mã mới.</p>`,
      ok: 'Mời ra và khóa',
      cancel: 'Thôi',
      cls: 'dlg-sm',
    }).then((ok) => {
      if (!ok) return;
      A.mq.kick(room).then((res: any) => {
        if (!res || res.ok === false) {
          A.toast((res && res.error) || 'Chưa gửi được lên máy chủ, thử lại', 'err');
          return;
        }
        if (res.demo) {
          teamLoad();
          const m = (S.TEAM || []).find((x) => x.name === by);
          if (m) {
            m.on = false;
            localStorage.setItem('itts-mq-team', JSON.stringify(S.TEAM));
          }
        } else teamLoad(true);
        S.mqKicked = { by, at: Date.now() };
        K.log('Mentor: mời ' + by + ' ra khỏi ' + (rr ? A.mq.roomLabel(rr) : room) + ' và khóa tài khoản');
        if (!res.demo && !res.locked) S.mqKicked = null;
        A.toast(
          res.demo || res.locked
            ? 'Đã mời ' + by + ' ra và khóa tài khoản'
            : res.byKey
              ? 'Đã đóng phòng. Người này vào bằng mật khẩu máy chủ nên không khóa được; muốn chặn thì nhờ người phụ trách kỹ thuật đổi mật khẩu đó'
              : 'Đã đóng phòng. ' + by + ' không có trong danh sách Tài khoản nên chưa khóa được',
        );
        K.rerender();
      });
    });
    return;
  }
  if (a === 'mqzok') {
    const u = b.dataset.uid,
      c0 = A.mq.read(false).list.find((e: any) => e.room === S.mqHostRoom && ['in', 'call'].includes(e.status));
    if (c0) {
      S.mqOkU[u] = c0.id;
      try {
        sessionStorage.setItem('itts-mq-oku', JSON.stringify(S.mqOkU));
      } catch (e) {
        /* bỏ qua */
      }
    }
    S.mqOddT[u + 'x'] = 1;
    A.toast('Đã đánh dấu là học viên, app không mời ra');
    return K.rerender();
  }
  if (a === 'mqnext') {
    const e = A.mq.callNext(b.dataset.room);
    if (e) A.toast(A.mq.tx('tInvited', { next: mqNm(e.name) }), 'ok');
    return K.rerender();
  }
  if (a === 'mqto') {
    const e = A.mq.callTo(b.dataset.id, b.dataset.room);
    if (e) A.toast(A.mq.tx('tInvited', { next: mqNm(e.name) }), 'ok');
    return K.rerender();
  }
  if (a === 'mqdone') {
    const xs = A.mq.read(false).list.find((e: any) => e.room === b.dataset.room && e.status === 'in');
    if (xs && mqND[xs.id] && mqND[xs.id].dirty) mqNoteSave(xs, false);
  }
  if (a === 'mqdone') {
    if (S.mqZ.st === 'on' && S.mqZ.host) {
      const x0 = A.mq.read(false).list.find((e: any) => e.room === b.dataset.room && e.status === 'in'),
        fx = (L: any) => (x0.zc && A.mq.zoom.byCode(x0.zc, L)) || A.mq.zoom.match(x0.name, L),
        u0 = x0 ? fx(A.mq.zoom.people()) : null;
      /* Không mời ra ngay (Zoom sẽ báo học viên bị đuổi): app của học viên tự rời phòng và hiện popup kết thúc lượt. Sau 30 giây vẫn còn trong Zoom (vd. vào bằng app Zoom trên điện thoại) thì mới mời ra */ if (
        u0
      ) {
        const uid0 = u0.id;
        setTimeout(() => {
          /* chỉ đúng người cũ theo id Zoom ghi lúc bấm (không tìm lại theo tên: dễ trúng người kế tiếp trùng tên), kể cả khi bị Zoom đẩy về phòng chờ; không bao giờ mời ra người đang khớp lượt hiện tại */ const u1 =
              A.mq.zoom.people().find((u: any) => u.id === uid0),
            c1 = A.mq.read(false).list.find((x: any) => x.room === b.dataset.room && ['in', 'call'].includes(x.status));
          if (u1 && !(c1 && ((c1.zc && A.mq.zoom.byCode(c1.zc, [u1])) || S.mqOkU[u1.id] === c1.id))) A.mq.zoom.expel(u1.id).catch(() => {});
        }, 30000);
      }
    }
    const xd = A.mq.read(false).list.find((x: any) => x.room === b.dataset.room && x.status === 'in');
    const e = A.mq.finishRoom(b.dataset.room, !!b.dataset.next, !!b.dataset.brk, !!(xd && S.mqCurId === xd.id && S.mqCurSt === 'left'));
    /* lost: đóng lượt lúc học viên đang vắng, app học viên mở lại sẽ báo lượt gặp sự cố, mời xếp hàng lại */ /* xác nhận cạnh nút vừa bấm: xong lượt của ai, mời ai tiếp */ if (
      !b.dataset.brk &&
      (xd || (b.dataset.next && e && e.name))
    )
      A.toast(
        A.mq.tx(b.dataset.next && e && e.name ? (xd ? 'tDoneNext' : 'tInvited') : 'tDone', {
          name: xd ? mqNm(xd.name) : '',
          next: e && e.name ? mqNm(e.name) : '',
        }),
        'ok',
      );
    if (b.dataset.brk) A.toast(A.mq.tx('tBreak', { s: Math.round(A.mq.breakMs() / 1000) }), 'info');
    return K.rerender();
  }
  if (a === 'mqgwait') {
    S.mqGoneWait = mqSS('gwait', b.dataset.id || '');
    return K.rerender();
  }
  if (a === 'mqgend') {
    /* khối vắng: chỉ đóng đúng lượt này (lượt có thể đã đổi), không mời người kế tiếp; lưu ghi chú đang sửa dở */ const x1 = A.mq
      .read(false)
      .list.find((z: any) => z.id === b.dataset.id && z.status === 'in');
    if (x1) {
      if (mqND[x1.id] && mqND[x1.id].dirty) mqNoteSave(x1, false);
      A.mq.finishRoom(b.dataset.room, false, false, true);
      A.toast(A.mq.tx('tDone', { name: mqNm(x1.name) }), 'ok');
    }
    S.mqGoneWait = mqSS('gwait', '');
    return K.rerender();
  }
  if (a === 'mqskip') {
    const id = b.dataset.id,
      d0 = A.mq.read(false),
      x = d0.list.find((e: any) => e.id === id);
    A.mq.remove(id);
    if (x) A.mq.callNext(x.room);
    return K.rerender();
  }
  if (a === 'mqrm') {
    A.dialog({
      title: 'Bỏ học viên khỏi hàng chờ?',
      html: '<p class="muted">Học viên thấy thông báo lượt đã bị bỏ và có thể xếp hàng lại.</p>',
      ok: 'Bỏ khỏi hàng',
      cancel: 'Hủy',
      cls: 'dlg-sm',
    }).then((ok) => {
      if (ok) {
        A.mq.remove(b.dataset.id);
        K.rerender();
      }
    });
    return;
  }
  if (a === 'mqaf') {
    S.mqAsk = b.dataset.f;
    return K.rerender();
  }
  if (a === 'mqsel') {
    /* đổi học viên đang xem: ghi chú đang sửa dở của người trước được lưu luôn, không mất */
    const nid = (K.root.querySelector<any>('.mqs-note') || {}).dataset,
      d0 = A.mq.read(false),
      e0 = nid && d0.list.concat(d0.hist).find((z: any) => z.id === nid.mqnid);
    const saved = !!(e0 && mqND[e0.id] && mqND[e0.id].dirty && mqNoteSave(e0, false));
    /* Bấm một lượt: giữ nguyên chỗ dòng vừa bấm trên màn (trước đây thẻ hồ sơ, thẻ ghi chú đổi cỡ làm danh sách nhảy đi chỗ khác); lần đầu bấm thì tắt dòng gợi ý */
    /* Neo: bấm dòng Hôm nay thì neo thẻ Hôm nay (giữ cả vị trí cuộn bên trong danh sách); bấm Về/Đóng thì neo khung video */
    const rid = b.dataset.id || '',
      inList = b.classList.contains('mqs-trow');
    const anc = () => K.root.querySelector<any>(inList ? '.mqs-today' : '.mqh-z'),
      a0 = anc(),
      y0 = a0 ? a0.getBoundingClientRect().top : 0,
      ls0 = inList && a0 ? a0.scrollTop : 0;
    try {
      localStorage.setItem('itts-mq-thint', '1');
    } catch (er) {
      /* bỏ qua */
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
    /* Bấm một lượt ở Hôm nay (anh 17/12/2026): bong bóng cạnh chỗ bấm "Xem hồ sơ bên dưới" + thẻ Hồ sơ nháy nền nhạt một lần cho thấy đã đổi.
         Nháy bằng Element.animate (không đổi class, nên lần vẽ lại kế tiếp không cắt ngang) */
    const sel =
        rid &&
        A.mq
          .read(false)
          .list.concat(A.mq.read(false).hist)
          .find((z: any) => z.id === rid),
      selN = mqNm(sel ? sel.name : (K.root.querySelector<any>('.mqs-trow.on b') || {}).textContent);
    if (saved) A.toast(A.mq.tx('hSavedSee', { name: mqNm(e0.name), to: selN }), 'ok');
    else if (inList && !same) A.toast(A.mq.tx('hSeeBelow', { name: selN }), 'info');
    const st = inList && !same && K.root.querySelector<any>('.mqs-st'),
      row = st && K.root.querySelector<any>('.mqs-trow.on');
    /* Một cột (điện thoại, máy hẹp): thẻ Hồ sơ nằm dưới, thường ngoài màn hình: cuộn tới rồi mới nháy */
    if (st && st.getBoundingClientRect().top > innerHeight - 80)
      st.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (st && st.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const tint = (row && getComputedStyle(row).getPropertyValue('--vt').trim()) || '#E8F1FD';
      try {
        st.animate([{ backgroundColor: tint }, { backgroundColor: getComputedStyle(st).backgroundColor }], { duration: 1400, easing: 'ease-out' });
      } catch (er) {
        /* bỏ qua */
      }
    }
    return;
  }
  if (a === 'mqqopen') {
    S.mqQOpen = !S.mqQOpen;
    return K.rerender();
  }
  if (a === 'mqasks') {
    const t = document.querySelector<any>('[data-tour-at="mq-asks"]');
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (a === 'mqntab') {
    S.mqNTab = b.dataset.t;
    return K.rerender();
  }
  if (a === 'mqpause') {
    const on = b.dataset.on === '1';
    if (!on) S.mqPzManual = true;
    b.disabled = true;
    b.dataset.tat = '1';
    A.mq.setPause(b.dataset.room, on).then((res: any) => {
      A.toast(
        res.ok ? A.mq.tx(on ? 'tBreak' : 'tResume', { s: Math.round(A.mq.breakMs() / 1000) }) : res.error || 'Chưa gửi được, thử lại',
        res.ok ? 'info' : 'err',
      );
      K.rerender();
    });
    return;
  }
  if (a === 'mqdev') {
    b.disabled = true;
    b.dataset.tat = '1';
    A.mq.devCheck().then(() => K.rerender());
    return;
  }
  if (a === 'mtvoice') {
    const m = S.TEAM && S.TEAM[+b.dataset.i];
    if (m) {
      try {
        new Audio(mqVoiceFile(m)).play().catch(() => {});
      } catch (e) {
        /* bỏ qua */
      }
    }
    return;
  }
  if (a === 'mqnoti') {
    b.disabled = true;
    b.dataset.tat = '1';
    A.mq.devNoti().then(() => K.rerender());
    return;
  }
  if (a === 'mptokfill') {
    const i = K.root.querySelector<any>('#mp-code');
    if (i) {
      i.value = mpTok();
      i.focus();
    }
    return;
  }
  if (a === 'mplogout') {
    if (A.mq.hb()) {
      A.toast('Bạn đang trực. Kết thúc ca rồi mới đăng xuất được.', {
        type: 'warn',
        action: {
          label: 'Tới nút Kết thúc ca',
          fn: () => {
            A.loc.hash = K.secHref('mentorq');
          },
        },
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
  if (a === 'mpedit') {
    S.mpEdit = S.mpEdit === b.dataset.id ? '' : b.dataset.id;
    return K.rerender();
  }
  if (a === 'mpkind') {
    S.mpKind = b.dataset.k;
    return K.rerender();
  }
  if (a === 'mpissue') {
    const text = String((K.root.querySelector<any>('#mp-itext') || {}).value || '').trim(),
      room = (K.root.querySelector<any>('#mp-iroom') || {}).value || '';
    if (text.length < 5) {
      A.toast('Ghi rõ chuyện gì xảy ra giúp quản trị nhé');
      return;
    }
    if (S.ME && S.ME.demo) {
      const L = K.readJSON('itts-mp-issues', []);
      L.push({ id: 'i' + Date.now().toString(36), at: Date.now(), by: S.ME.name, tid: 'demo', room, kind: S.mpKind, text, st: 'new' });
      localStorage.setItem('itts-mp-issues', JSON.stringify(L.slice(-60)));
      A.toast('Đã gửi cho quản trị (bản demo)');
      return K.rerender();
    }
    b.disabled = true;
    b.dataset.tat = '1';
    A.mq.send('issue', { kind: S.mpKind, room, text }).then((r: any) => {
      if (r && r.ok) {
        A.toast('Đã gửi cho quản trị');
        mpLoad(true);
      } else {
        b.disabled = false;
        A.toast((r && r.error) || 'Chưa gửi được, thử lại', 'err');
      }
    });
    return;
  }
  /* Admin › Tài khoản Mentor */
  if (/^mt(add|del|code|room|shadd|shdel|save|copy|issdone)$/.test(a)) {
    if (a === 'mtcopy') {
      (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.v) : Promise.reject()).then(
        () => A.toast('Đã chép'),
        () => A.toast('Chép không được, bôi đen để chép'),
      );
      return;
    }
    if (a === 'mtissdone') {
      const id = b.dataset.id,
        undo = !!b.dataset.undo,
        by0 = localStorage.getItem('itts-adm-ten') || '';
      if (!undo && !by0 && !b.dataset.sure && A.ordAdmin) {
        A.ordAdmin.askMe('Đã xử lý sự cố này?', 'Sự cố chuyển xuống mục Sự cố đã xử lý, kèm giờ và tên bạn.', 'Đã xử lý').then((ok: any) => {
          if (ok) {
            b.dataset.sure = '1';
            b.click();
          }
        });
        return;
      }
      if (!teamLive()) {
        S.TEAMISS.forEach((x) => {
          if (x.id === id) {
            x.st = undo ? 'new' : 'done';
            x.doneBy = by0 || 'Quản trị';
            x.doneAt = Date.now();
          }
        });
        localStorage.setItem('itts-mp-issues', JSON.stringify(S.TEAMISS));
        K.navRedraw();
        return K.rerender();
      }
      A.mq.send('issuedone', Object.assign({ id, by: by0 || 'Quản trị' }, undo ? { undo: '1' } : {})).then((r: any) => {
        if (r && r.ok) {
          K.log(undo ? 'Mở lại sự cố Mentor báo' : 'Đánh dấu đã xử lý sự cố Mentor báo');
          A.toast(undo ? 'Đã mở lại sự cố' : 'Đã xử lý. Xem lại ở mục Sự cố đã xử lý', 'ok');
          teamLoad(true);
        } else A.toast((r && r.error) || 'Chưa lưu được');
      });
      return;
    }
    if (!S.TEAM) return;
    const i = +b.dataset.i,
      m = S.TEAM[i];
    if (a === 'mtadd') {
      S.TEAM.push({ id: 'm' + Date.now().toString(36), name: '', on: true, rooms: [], shifts: [], hasCode: false });
      S.teamDirty = true;
      K.rerender();
      const ins = K.root.querySelectorAll<any>('.mt-name');
      if (ins.length) ins[ins.length - 1].focus();
      return;
    }
    if (a === 'mtsave') {
      if (S.TEAM.some((x) => !String(x.name || '').trim())) {
        A.toast('Nhập tên cho mọi Mentor trước khi lưu');
        return;
      }
      teamSave();
      return;
    }
    if (!m) return;
    if (a === 'mtdel') {
      A.dialog({
        title: 'Xóa Mentor ' + esc(m.name || '') + '?',
        html: '<p class="qtr-mute">Mã đăng nhập của Mentor này hết dùng ngay sau khi Lưu. Lịch sử lượt và ghi chú vẫn giữ.</p>',
        ok: 'Xóa',
        cancel: 'Hủy',
        cls: 'dlg-sm',
      }).then((ok) => {
        if (ok) {
          S.TEAM!.splice(i, 1);
          delete S.teamCodes[m.id];
          S.teamDirty = true;
          K.rerender();
        }
      });
      return;
    }
    if (a === 'mtcode') {
      if (!String(m.name || '').trim()) {
        A.toast('Nhập tên Mentor trước');
        return;
      }
      const c = newCode();
      S.teamCodes[m.id] = c;
      S.teamDirty = true;
      teamSave().then((ok: any) => {
        if (!ok) return;
        const msg = 'Cổng Mentor: ' + portalUrl() + '\nMã đăng nhập: ' + c;
        A.dialog({
          title: 'Mã đăng nhập của ' + esc(m.name),
          html: `<p class="qtr-mute">Bạn gửi riêng cho ${esc(m.name)} qua Zalo hoặc email. Mã chỉ hiện một lần, nếu quên thì bạn tạo mã mới.</p><pre class="mt-code">${esc(msg)}</pre>`,
          ok: 'Chép và đóng',
          cancel: 'Đóng',
          cls: 'dlg-sm',
        }).then((cp) => {
          if (cp && navigator.clipboard) navigator.clipboard.writeText(msg).then(() => A.toast('Đã chép mã và link'));
        });
      });
      return;
    }
  }
  if (a === 'mqkey') {
    const v = (K.root.querySelector<any>('#mq-key') || {}).value || '';
    if (v.length < 8) {
      A.toast('Mật khẩu máy chủ cần ít nhất 8 ký tự');
      return;
    }
    localStorage.setItem(A.mq.AKEY, v);
    localStorage.removeItem('itts-mq-cfgsent');
    A.mq.send('admin').then((r: any) => {
      A.toast(r && r.ok ? 'Đã lưu, máy chủ nhận mật khẩu' : 'Máy chủ chưa nhận mật khẩu này, kiểm tra lại MENTOR_KEY');
      mqCfgSync();
      K.rerender();
    });
    return;
  }
  if (a === 'mqping') {
    A.mq.send('ping').then((r: any) => {
      A.toast(
        !r || !('zoom' in r)
          ? 'Máy chủ chưa trả lời như máy chủ Hỏi Mentor. Kiểm tra địa chỉ /exec, quyền truy cập "Bất kỳ ai", file mentor.gs và đã triển khai Phiên bản mới chưa'
          : 'Máy chủ trả lời. Zoom: ' +
              (r.zoom ? 'đã có khóa' : 'chưa có khóa') +
              ' · Mật khẩu máy chủ: ' +
              (r.key ? 'đã đặt' : 'chưa đặt') +
              (r.rooms ? ' · Phòng Zoom: ' + Object.keys(r.rooms).length : ''),
      );
      K.rerender();
    });
    return;
  }
  /* Ghi chú lượt: đánh giá nhanh, nhãn, tài liệu, lưu */
  if (a === 'mqhw' || a === 'mqhwx') {
    /* Giao bài luyện theo dạng câu: mở khối với dạng yếu nhất (hoặc dạng bấm ở gợi ý), hạn 3 ngày */
    const id = b.dataset.id,
      e = A.mq
        .read(false)
        .list.concat(A.mq.read(false).hist)
        .find((z: any) => z.id === id);
    if (!e) return;
    const D = mqDraft(e);
    if (a === 'mqhwx') {
      D.hw = null;
      D.hwEdit = false;
      if (e.hw) {
        mqNoteSave(e, false);
        A.toast('Đã bỏ bài luyện');
      }
      K.rerender();
      return;
    } else {
      const W = mqWeakest(e.prof),
        t = b.dataset.t || (W && W[0]) || Object.keys(MQT())[0],
        w = ((e.prof || {}).wt || []).find((x: any) => x[0] === t),
        due = A.dayKey(new Date(Date.now() + 3 * 864e5));
      D.hw = Object.assign({ n: Math.min(10, mqTypeAvail(t) || 10), due, msg: '' }, D.hw || {}, {
        t,
        b: w && w[3] && w[2] ? Math.round((w[1] / w[2]) * 100) : null,
      });
    }
    D.dirty = true;
    D.hwEdit = true;
    K.rerender();
    return; /* không tự cuộn trang: thầy đang nhìn video */
  }
  /* Giao luôn (1 chạm từ dạng yếu, hoặc nút Giao bài / Lưu bài đã sửa): lưu ngay, học viên thấy ngay trong app */
  if (a === 'mqhwgo' || a === 'mqhwedit') {
    const id = b.dataset.id,
      e = A.mq
        .read(false)
        .list.concat(A.mq.read(false).hist)
        .find((z: any) => z.id === id);
    if (!e) return;
    const D = mqDraft(e);
    if (a === 'mqhwedit') {
      D.hwEdit = true;
      K.rerender();
      return;
    }
    if (b.dataset.t) {
      const t = b.dataset.t,
        w = ((e.prof || {}).wt || []).find((x: any) => x[0] === t);
      D.hw = {
        t,
        n: Math.min(10, mqTypeAvail(t) || 10),
        due: A.dayKey(new Date(Date.now() + 3 * 864e5)),
        msg: '',
        b: w && w[3] && w[2] ? Math.round((w[1] / w[2]) * 100) : null,
      };
    }
    if (!D.hw) return;
    D.hwEdit = false;
    if (mqNoteSave(e, false)) A.toast('Đã giao ' + +D.hw.n + ' câu ' + ((MQT()[D.hw.t] || {}).name || D.hw.t) + '. Học viên thấy ngay trong app');
    K.rerender();
    return;
  }
  if (/^mqn(rate|tag|doc|docrm|save)$/.test(a)) setTimeout(mqNdKeep, 0);
  if (/^mqn(rate|tag|doc|docrm|save)$/.test(a)) {
    const id = b.dataset.id,
      e = A.mq
        .read(false)
        .list.concat(A.mq.read(false).hist)
        .find((z: any) => z.id === id);
    if (!e) return;
    const D = mqDraft(e);
    if (a === 'mqnrate') {
      D.rate = D.rate === +b.dataset.n ? 0 : +b.dataset.n;
      D.dirty = true;
    }
    if (a === 'mqntag') {
      const g = b.dataset.tag;
      D.tags = D.tags.includes(g) ? D.tags.filter((z: any) => z !== g) : D.tags.concat(g);
      D.dirty = true;
    }
    if (a === 'mqndoc') {
      D.docs.push({ t: '', u: '' });
      D.dirty = true;
    }
    if (a === 'mqndocrm') {
      D.docs.splice(+b.dataset.i, 1);
      D.dirty = true;
    }
    if (a === 'mqnsave') mqNoteSave(e, true);
    if (a === 'mqnrate' || a === 'mqntag' || a === 'mqndocrm') mqAutoSave(e, true);
    return K.rerender();
  }
  if (a === 'mqroomset') {
    const rid = b.dataset.room,
      r = A.mq.roomsAll ? A.mq.roomsAll().find((x: any) => x.id === rid) : null,
      V: Record<string, string> = { 'mqr-num': '', 'mqr-pw': '', 'mqr-url': '' };
    const onIn = (ev: any) => {
      if (ev.target.id in V) V[ev.target.id] = ev.target.value;
    };
    document.addEventListener('input', onIn);
    A.dialog({
      title: 'Nối phòng Zoom cho ' + esc((r && r.name) || rid),
      cls: 'dlg-sm',
      ok: 'Lưu',
      cancel: 'Hủy',
      html: `<p class="muted">Chép từ cuộc họp Zoom của phòng này (tạo trong tài khoản Zoom của trung tâm). Lưu xong học viên thấy phòng ngay, không cần sửa Apps Script.</p>
          <div class="stack" style="gap:10px;text-align:left"><label class="qtr-f"><span>Số phòng họp (Meeting ID)</span><input id="mqr-num" class="qtr-in" inputmode="numeric" placeholder="Ví dụ: 812 3456 7890"></label>
          <label class="qtr-f"><span>Mật mã (Passcode)</span><input id="mqr-pw" class="qtr-in" autocomplete="off"></label>
          <label class="qtr-f"><span>Link mời</span><input id="mqr-url" class="qtr-in" placeholder="https://us06web.zoom.us/j/..."></label></div>`,
    }).then((ok) => {
      document.removeEventListener('input', onIn);
      if (!ok) return;
      A.mq.roomSet(rid, { num: V['mqr-num'], pw: V['mqr-pw'], url: V['mqr-url'].trim() }).then((res: any) => {
        if (!res || !res.ok) {
          A.toast((res && res.error) || 'Chưa lưu được, thử lại sau', 'err');
          return;
        }
        K.log('Nối phòng Zoom cho ' + rid);
        A.mq.poll(true);
        A.toast(
          res.room && res.room.acct === 'other'
            ? 'Đã lưu. Lưu ý: phòng này không thuộc tài khoản Zoom của trung tâm nên Mentor chưa vào được vai chủ trì trong trang.'
            : 'Đã nối phòng Zoom, học viên thấy phòng này ngay',
        );
        setTimeout(K.rerender, 800);
      });
    });
    return;
  }
  if (a === 'mqcred') {
    const id = b.dataset.id,
      e =
        A.mq
          .read(false)
          .list.concat(A.mq.read(false).hist)
          .find((x: any) => x.id === id) || {},
      V: Record<string, string> = { 'mqc-n': '1', 'mqc-why': '', 'mqc-by': S.mqCredBy };
    const onIn = (ev: any) => {
      if (ev.target.id in V) V[ev.target.id] = ev.target.value;
    };
    document.addEventListener('input', onIn);
    A.dialog({
      title: 'Cộng bù ngày Mentor cho ' + esc(e.name || 'học viên') + '?',
      cls: 'dlg-sm',
      ok: 'Cộng bù',
      cancel: 'Hủy',
      html: `<p class="muted">Ghi nhận sai sót của lượt này (Zoom lỗi, mentor vắng, trừ nhầm...). Học viên được cộng lại ngày và thấy lý do trong trang Hỏi Mentor.</p>
          <div class="stack" style="gap:10px;text-align:left"><label class="qtr-f"><span>Số buổi cộng</span><input id="mqc-n" class="qtr-in" type="number" min="1" max="10" value="1"></label>
          <label class="qtr-f"><span>Lý do</span><textarea id="mqc-why" class="qtr-in" rows="2" placeholder="Ví dụ: Zoom rớt mạng, học viên chưa hỏi xong"></textarea></label>
          <label class="qtr-f"><span>Người cộng</span><input id="mqc-by" class="qtr-in" value="${esc(S.mqCredBy)}" placeholder="Tên của bạn"></label></div>`,
    }).then((ok) => {
      document.removeEventListener('input', onIn);
      const g = (k: string) => V[k] || '';
      if (!ok) return;
      const why = g('mqc-why').trim(),
        by = g('mqc-by').trim();
      if (!why || !by) {
        A.toast('Ghi lý do và người cộng để học viên và trung tâm đối chiếu', 'warn');
        return;
      }
      S.mqCredBy = by;
      localStorage.setItem(A.mq.BYK, by);
      A.mq.credit(id, +g('mqc-n') || 1, why, by);
      K.log('Cộng bù ngày Mentor cho ' + (e.name || id));
      A.toast('Đã cộng bù, học viên thấy trong trang Hỏi Mentor');
      K.rerender();
    });
    return;
  }
  if (a === 'mqans') {
    const t = K.root.querySelector<any>(`[data-mqans="${CSS.escape(b.dataset.id)}"]`),
      v = t ? t.value.trim() : '';
    if (!v) {
      A.toast('Gõ câu trả lời trước khi gửi', 'warn');
      return;
    }
    delete mqAnsD[b.dataset.id];
    dkSet('a:' + b.dataset.id, null);
    A.mq.answer(b.dataset.id, v, 'Mentor');
    K.log('Trả lời câu hỏi Mentor');
    (A.mq.api() ? A.mq.sent() : Promise.resolve(true)).then((ok: any) => {
      A.toast(
        ok ? 'Đã gửi trả lời, học viên thấy ngay trong app' : 'Câu này chưa gửi được: có thể Mentor khác vừa trả lời rồi. Bạn xem lại danh sách nhé.',
        ok ? 'ok' : 'warn',
      );
    });
    return K.rerender();
  }
}
