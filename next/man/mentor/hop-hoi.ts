/* Hộp Hỏi Mentor câu này (A.mentorAsk), hộp sửa và hỏi thêm một câu, gửi câu hỏi, câu đang viết dở. Trang Hỏi Mentor (#/hoi-mentor) viết bằng React: ../hoi-mentor/.
   Luật hàng chờ và dữ liệu: ./hang-cho.ts (A.mq). Cài đặt: A.MENTOR_ROOM (admin › Mentor › Khung giờ & phòng Mentor).
   Các trạng thái của học viên: chưa có gói Mentor › ghi câu hỏi › đang chờ (vị trí, giờ dự kiến) › đến lượt (đếm ngược để vào) › trong phòng (đồng hồ lượt) › xong. */
import type { NhapHoi } from '../hoi-mentor/kieu';
import type { CauGui, HoiTu, Tep } from './kieu';
import { A } from './gio';

const { esc, icon } = A;
const DK = 'itts-mq-draft';
/* Lời dặn chờ lượt (để nguyên trang, bật loa) nháy viền đỏ vài lần cho học viên để ý (anh 17/12/2026, ngoại lệ có chủ ý của nguyên tắc không viền màu, docs/10 mục 28).
   Quay lại tab thì nháy lại một lượt; bật giảm chuyển động thì không nháy (CSS) */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  document.querySelectorAll<HTMLElement>('.mq-mw-tip').forEach((x) => {
    x.style.animation = 'none';
    void x.offsetWidth;
    x.style.animation = '';
  });
});
const draft = (): NhapHoi => {
  try {
    const v = JSON.parse(sessionStorage.getItem(DK) || 'null');
    if (v && typeof v === 'object') return { skill: v.skill || '', text: v.text || '', files: Array.isArray(v.files) ? v.files : [], want: v.want || '' };
  } catch (e) {
    /* bỏ qua */
  }
  return { skill: '', text: '', files: [], want: '' };
};
const keep = (F: unknown) => {
  try {
    sessionStorage.setItem(DK, JSON.stringify(F));
  } catch (e) {
    /* bỏ qua */
  }
};

const C0 = () => A.mq.cfg();
/* Ô đồng ý gửi dữ liệu cho Mentor (luật BVDLCN 2025, anh đồng ý 18/12/2026, "gọn gàng thôi"): chỉ hiện khi chưa tích, ngay trên nút gửi / xếp hàng.
   Tích là lưu luôn (A.mq.consentSet, kèm thời điểm), lần sau không hỏi lại. Dùng lại ô tích .er-chk của trang Đăng ký thi */
const consentLine = () =>
  A.mq.consent()
    ? A.auth && A.auth.trial
      ? `<p class="muted text-13 m-0 mt-0.5">${esc(A.uiTx('tryMqNote'))}</p>`
      : ''
    : `<label class="er-chk mq-consent text-13 text-ink2 mt-0.5 [&_input]:w-4.5 [&_input]:h-4.5 [&_input]:mt-0.25 [&_a]:text-inherit [&_a]:underline"><input type="checkbox" data-mqconsent><span>${H('cAgree')} <a href="${esc(T('cPolicyUrl'))}" target="_blank" rel="noopener">${H('cPolicy')}</a></span></label>`;
/* Chưa tích mà bấm gửi: tô chữ ô đồng ý, đưa ô vào tầm nhìn */
const consentNudge = () => {
  const l = document.querySelector('.dlg .mq-consent');
  if (!l) {
    A.toast(T('cNeed'), { type: 'warn', long: true });
    return;
  }
  l.classList.add('er-bad');
  l.scrollIntoView({ block: 'center', behavior: 'smooth' });
  const i = l.querySelector('input');
  if (i) i.focus({ preventScroll: true });
};
if (!A._mqConsentL) {
  A._mqConsentL = 1;
  document.addEventListener('change', (e: any) => {
    if (!e.target.matches || !e.target.matches('.dlg [data-mqconsent]')) return;
    A.mq.consentSet(e.target.checked);
    const l = e.target.closest('.mq-consent');
    if (l && e.target.checked) {
      l.classList.remove('er-bad');
      e.target.removeAttribute('aria-invalid');
      const d = document.getElementById('mqa-err');
      if (d && d.textContent === T('cNeed')) d.hidden = true;
    }
  });
}
/* Chữ trên trang lấy từ admin (A.MENTOR_ROOM.text, xem A.MQ_TEXT): T = chữ thường, H = chữ đã thoát HTML */
const T = (k: string, v?: any): string => A.mq.tx(k, v),
  H = (k: string, v?: any): string => esc(A.mq.tx(k, v));
/* Mentor mua kèm gói cũ (Trọn bộ + Mentor, nay không bán) chưa bấm Bắt đầu: mời bắt đầu Mentor trước khi xếp hàng Zoom để không trừ ngày quà.
   Trả về Promise true = xếp hàng tiếp, false = thôi */
const pendFirst = (): Promise<boolean> => {
  const R = A.mq.right();
  if (!R.pend || R.unl) return Promise.resolve(true);
  return A.dialog({
    cls: 'dlg-sm',
    art: A.cam ? A.cam('hi', 64) : '',
    title: T('pTitle'),
    html: `<p class="muted">${H('pText', { n: R.pend })}</p>`,
    ok: T('pOk'),
    cancel: T('pGift'),
  }).then((ok: unknown) => (ok ? A.startMentor(true).then(() => true) : true));
};
/* Kỹ năng gợi ý theo tên phần học (học viên không phải chọn lại) */
const skillOf = (n: unknown) => {
  const t = String(n || '').toLowerCase(),
    sk = C0().skills || [];
  const g = /read|đọc/.test(t)
    ? 'Đọc'
    : /listen|nghe/.test(t)
      ? 'Nghe'
      : /writ|viết/.test(t)
        ? 'Viết'
        : /speak|nói|pronun|phát âm/.test(t)
          ? 'Nói'
          : 'Ngữ pháp, từ vựng';
  return sk.includes(g) ? g : sk[0] || g;
};

/* Hộp "Hỏi Mentor câu này" (nút trong bài học, Sổ câu sai, Tự đánh giá): kèm sẵn chỗ đang học, câu, đáp án học viên chọn.
   Có gói: Gửi câu hỏi (nhắn) hoặc Xếp hàng gặp Zoom khi đang trong giờ trực.
   Chưa có gói: lời mời mua gói ngay trong hộp, kèm số câu hỏi thử miễn phí (A.MENTOR_ROOM.freeAsks, sửa trong admin). */
A.mentorAsk = (x?: HoiTu) => {
  if (A.auth && A.auth.guest) {
    A.loginDlg('mentor');
    return Promise.resolve(false);
  } /* khách: hỏi Mentor (kể cả câu thử) phải đăng nhập, lượt thử tính theo tài khoản */
  x = x || {};
  const C = C0(),
    ctx = {
      where: x.where || '',
      q: String(x.q || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 300),
      mine: x.mine || '',
      right: x.right || '',
      opts: (Array.isArray(x.opts) ? x.opts : []).slice(0, 6).map((o: unknown) => String(o == null ? '' : o).slice(0, 160)),
      key: x.key == null ? '' : String(x.key).slice(0, 200),
      link: x.where && A.loc ? String(A.loc.hash || '').slice(0, 200) : '',
    }; /* opts, key, link: cho Mentor thấy đủ phương án, đáp án và mở đúng câu (ctxHTML 'qtr'); phía học viên không hiện key */
  let skill = x.skill || skillOf(x.part);
  const R = A.mq.right(),
    free = A.mq.freeLeft(),
    d = A.mq.read(),
    queued = !!A.mq.mine(d);
  const zoom = R.ok && C.on !== false && !!A.mq.nowSlot() && !queued && !A.mq.late(''),
    trial = !R.text,
    canSend = R.text || free > 0;
  let text = '';
  const box = `<div class="mqa-ctx">${A.mq.ctxHTML(ctx)}</div>`;
  const inp = canSend
    ? `<label class="vh" for="mqa-text">${H('fText')}</label><textarea id="mqa-text" class="write" rows="3" maxlength="800" placeholder="${esc(C.qPh || '')}"></textarea><p class="mq-err" id="mqa-err" role="alert" hidden></p>`
    : '';
  /* Chưa có gói trả phí: nhắn hỏi theo số câu thử; có Mentor chưa bắt đầu thì mời bắt đầu; chỉ còn ngày quà thì ngày quà dùng gặp Zoom */
  const buy = R.text
    ? ''
    : `<div class="mqa-buy flex gap-2 items-start px-3 py-2.5 rounded-12 bg-soft2 border border-line text-ink text-14 mt-2.5 [&_b]:text-inherit">${icon.chat(16)}<span>${R.pend ? H('aPend', { n: R.pend }) : (R.gift ? H('aGift') : esc(C.qBuy || '')) + ' ' + (free > 0 ? H('aFree', { n: free }).replace(String(free), '<b>' + free + '</b>') : H('aFreeOut'))}</span></div>`;
  const use =
    R.ok || R.text
      ? `<p class="muted mqa-use text-13 mt-2">${R.unl ? H('aUnl', { goi: A.mentorGoi(R.M.unl), n: R.M.uLeft }) : R.text ? H('aSes', { n: R.left }) : H('aGiftUse', { n: R.left })}${queued ? ' ' + H('aQueued') : !zoom && C.on !== false && canSend ? ' ' + H('aOff', { next: A.mq.askTxt() }) : ''}</p>`
      : '';
  const btns =
    `${canSend ? `<button class="btn ${zoom || !R.text ? 'b-o' : 'b-r'}" data-dlg="send">${icon.chat(16)} ${H(trial ? 'bTrial' : 'bSend')}</button>` : ''}${zoom ? `<button class="btn b-r" data-dlg="zoom">${icon.video(16)} ${H('bZoom')}</button>` : ''}` +
    (R.pend && !R.unl
      ? `<button class="btn b-r" data-dlg="start">${H('bStart')}</button>`
      : !R.text
        ? `<button class="btn ${zoom ? 'b-o' : 'b-r'}" data-dlg="shop">${H('bShop')}</button>`
        : '');
  const onIn = (e: any) => {
    if (e.target.id === 'mqa-text') text = e.target.value;
  };
  const guard = (e: any) => {
    const b = e.target.closest && e.target.closest('.dlg-mqa [data-dlg="send"],.dlg-mqa [data-dlg="zoom"]');
    if (!b) return;
    const noC = !A.mq.consent();
    if (!noC && text.trim().length >= 5) return;
    e.stopPropagation();
    e.preventDefault();
    const m = document.getElementById('mqa-err');
    if (m) {
      m.hidden = false;
      m.textContent = T(text.trim().length < 5 ? 'eShort' : 'cNeed');
    }
    if (noC && text.trim().length >= 5) {
      consentNudge();
      return;
    }
    const t = document.getElementById('mqa-text');
    if (t) t.focus();
  };
  document.addEventListener('input', onIn);
  document.addEventListener('click', guard, true);
  setTimeout(() => {
    const t = document.getElementById('mqa-text');
    if (t) t.focus();
  }, 60);
  return A.dialog({
    cls: 'dlg-mqa',
    art: `<div class="mup-head flex items-center gap-3">${A.cam ? A.cam(R.ok || R.text ? 'hi' : 'think', 56) : ''}<div class="cb-badge">${icon.chat(14)} ${H('aBadge')}</div>${A.adminMode && A.adminMode() ? `<span class="inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer" role="button" tabindex="0" data-dlg="adm" data-admat="#/khung-gio-mentor" title="Sửa chữ của hộp hỏi trong trình soạn">${icon.pen(13)} Sửa</span>` : ''}</div>`,
    title: x.title || C.qBtn || T('aBadge'),
    html: `${box}${inp}${buy}${use}${canSend || zoom ? consentLine() : ''}<div class="dlg-acts mqa-acts mt-3.5 flex-wrap">${btns}</div>`,
  }).then((v: any) => {
    document.removeEventListener('input', onIn);
    document.removeEventListener('click', guard, true);
    if (!x.skill && !x.part) skill = skillOf(text); /* mở từ trang Hỏi Mentor: đoán kỹ năng theo câu hỏi, không gắn đại */
    const q = { skill, text: text.trim(), files: [], ctx, from: ctx.where || ctx.q ? 'lesson' : 'text' };
    if (v === 'send') sendAsk(q, trial, T('tAsked', { next: A.mq.askTxt() }));
    else if (v === 'zoom')
      pendFirst().then((go: boolean) => {
        if (!go) return;
        const r = A.mq.join(q);
        if (r.err) A.toast(r.err, 'err');
        else {
          A.loc.hash = '#/hoi-mentor';
          A.mq.sent().then((ok: boolean) => (A.auth && A.auth.trial ? baoThu() : ok ? A.toast(T('tQueued'), 'ok') : notSent(q)));
        }
      });
    else if (v === 'start') A.startMentor();
    else if (v === 'shop') {
      try {
        sessionStorage.setItem(DK, JSON.stringify({ skill, text: (ctx.where ? ctx.where + (ctx.q ? ': ' + ctx.q : '') + '\n' : '') + text.trim(), files: [] }));
      } catch (e) {
        /* bỏ qua */
      }
      A.showShop('mentor');
    }
    return v;
  });
};

/* Máy chủ chưa nhận (đã tự gửi lại 3 lần): trả câu hỏi về ô nhập ở trang Hỏi Mentor, báo rõ là chưa gửi */
const notSent = (q: CauGui) => {
  const F = draft();
  if (!String(F.text || '').trim()) {
    F.text = A.mq.noQ(q.text) ? '' : q.text;
    F.skill = q.skill || '';
    F.files = (q.files || []).slice();
    F.want = q.want || '';
    keep(F);
  }
  if (!A.mq.net().err) A.toast(T('tNotSent'), { type: 'warn', long: true, key: 'mq-notsent' });
  if (A.hoiMentor.khiTra) A.hoiMentor.khiTra();
};
const baoThu = () => A.toast(A.uiTx('tryMqNote'), { type: 'info', long: true, key: 'thu-gui' });
const sendAsk = (q: CauGui, trial: boolean, done: string): Promise<boolean> => {
  A.mq.ask(Object.assign(q, { trial }));
  if (A.auth && A.auth.trial) {
    baoThu();
    return Promise.resolve(true);
  } /* bản học thử: câu hỏi chỉ nằm ở tab này */
  if (trial) A.mq.useFree();
  return A.mq.sent().then((ok: boolean) => {
    if (ok) {
      A.toast(done, 'ok');
      return true;
    }
    if (trial) A.mq.backFree();
    notSent(q);
    return false;
  });
};

/* Hộp sửa, bổ sung, hỏi thêm một câu hỏi đã gửi (cùng kiểu hộp Hỏi Mentor câu này) */
const textDlg = (title: string, val: string, withFile: boolean, ok: string, note?: string): Promise<{ text: string; files: Tep[] } | null> => {
  let text = val || '';
  const fl: Tep[] = [];
  const onIn = (e: any) => {
    if (e.target.id === 'mqk-text') text = e.target.value;
  };
  const onCh = (e: any) => {
    if (!e.target.matches || !e.target.matches('[data-mqkfile]')) return;
    [...(e.target.files || [])]
      .filter((f) => f.size <= 10 * 1048576)
      .slice(0, 3 - fl.length)
      .forEach((f) => fl.push({ name: f.name, size: f.size, type: f.type }));
    const o = document.getElementById('mqk-files');
    if (o) o.innerHTML = fl.map((f) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)}</span>`).join('');
  };
  document.addEventListener('input', onIn);
  document.addEventListener('change', onCh);
  setTimeout(() => {
    const t = document.getElementById('mqk-text') as HTMLTextAreaElement | null;
    if (t) {
      t.focus();
      t.setSelectionRange(t.value.length, t.value.length);
    }
  }, 60);
  return A.dialog({
    cls: 'dlg-mqa',
    title,
    html: `<label class="vh" for="mqk-text">${esc(title)}</label>${note ? `<div class="mqa-buy flex gap-2 items-start px-3 py-2.5 rounded-12 bg-soft2 border border-line text-ink text-14 mt-2.5 [&_b]:text-inherit">${icon.chat(16)}<span>${esc(note)}</span></div>` : ''}<textarea id="mqk-text" class="write" rows="4" maxlength="800">${esc(val || '')}</textarea>${withFile ? `<div class="flex flex-wrap gap-2 items-center"><span id="mqk-files" class="mq-files flex flex-wrap gap-1.5"></span><label class="btn btn-sm b-o cursor-pointer relative">${icon.clip(16)} ${H('kAttach')}<input type="file" class="vh" data-mqkfile multiple accept="image/*,.pdf,.doc,.docx"></label></div>` : ''}`,
    ok,
    cancel: T('fCancel'),
  }).then((v: any) => {
    document.removeEventListener('input', onIn);
    document.removeEventListener('change', onCh);
    return v ? { text: text.trim(), files: fl } : null;
  });
};

/* Trang Hỏi Mentor (React) dùng chung. khiTra: trang đang mở thì đặt vào đây hàm nhận lại câu hỏi chưa gửi được */
A.hoiMentor = { nhap: draft, luuNhap: keep, khiTra: null, hop: textDlg, gui: sendAsk, chuaGui: notSent, batDauTruoc: pendFirst };
