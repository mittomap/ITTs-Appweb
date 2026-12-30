import { A } from '../gio';
import { mqAnsD } from './cai-dat';
import { dkSet, mqAnsBase, mqNdKeep, mqDraft, mqAutoSave } from './ghi-chu';
import { S, K } from './trang-thai';
import { mtTokErr, TEAMDEMO0 } from './doi-ngu';

/* Gõ, chọn ở các ô của phần Mentor, nhận ra qua các data- này. Trả true là ô của Mentor, admin.js không làm tiếp */
const O = ['mqans', 'mqn', 'mqhw', 'mqntpl', 'mqnlib', 'mqday', 'mpq', 'mtd', 'mt'];
const cuaMentor = (t: any): boolean => !!(t && t.dataset) && O.some((k) => t.dataset[k] != null);
export function khiGo(e: any): boolean {
  if (!cuaMentor(e.target)) return false;
  go(e);
  return true;
}
export function khiDoi(e: any): boolean {
  if (!cuaMentor(e.target)) return false;
  doi(e);
  return true;
}

function go(e: any) {
  const t = e.target;
  if (e.target.dataset && e.target.dataset.mqans != null) mqAnsD[e.target.dataset.mqans] = e.target.value; /* câu trả lời gõ dở: giữ khi chuyển trang, vẽ lại */
  if (e.target.dataset && e.target.dataset.mqans != null) {
    const id = e.target.dataset.mqans,
      a = (A.mq.read(false).asks || []).find((x: any) => x.id === id);
    if (a)
      dkSet(
        'a:' + id,
        String(e.target.value).trim() && String(e.target.value).trim() !== String((A.mq.cur(a) || {}).answer || '').trim()
          ? { v: e.target.value, base: mqAnsBase(a) }
          : null,
      );
  }
  if (e.target.dataset && (e.target.dataset.mqn || e.target.dataset.mqhw)) setTimeout(mqNdKeep, 0);
  if (t.dataset.mpq != null) {
    S.mpQ = t.value;
    K.render();
    return;
  } /* đổi chữ tìm thì A.pager tự về trang 1 */
  if (t.dataset.mtd === 'tok') {
    S.TEAMDEMO.tok = t.value.trim();
    S.demoDirty = true;
    const w = K.root.querySelector<any>('.mt-tokerr');
    if (w) w.textContent = mtTokErr();
    if (!S.teamDirty) {
      S.teamDirty = true;
      const sv = K.root.querySelector<any>('[data-a="mtsave"]');
      if (sv && sv.disabled) {
        sv.disabled = false;
        sv.dataset.tat = 'mo';
      }
    }
    return;
  }
  if (t.dataset.mt === 'name' && S.TEAM && S.TEAM[+t.dataset.i]) {
    S.TEAM[+t.dataset.i].name = t.value;
    if (!S.teamDirty) {
      S.teamDirty = true;
      const sv = K.root.querySelector<any>('[data-a="mtsave"]');
      if (sv && sv.disabled) {
        sv.disabled = false;
        sv.dataset.tat = 'mo';
      }
    }
    return;
  }
  if (t.dataset.mqhw && A.mq) {
    const e = A.mq
      .read(false)
      .list.concat(A.mq.read(false).hist)
      .find((z: any) => z.id === t.dataset.id);
    if (!e) return;
    const D = mqDraft(e);
    if (!D.hw) return;
    const k = t.dataset.mqhw;
    D.hw[k] = k === 'n' ? Math.max(1, Math.min(30, +t.value || 1)) : t.value;
    if (k === 't') {
      const w = ((e.prof || {}).wt || []).find((x: any) => x[0] === t.value);
      D.hw.b = w && w[3] && w[2] ? Math.round((w[1] / w[2]) * 100) : null;
    }
    D.dirty = true;
    if (k === 't' || t.type === 'date') K.rerender();
    return;
  }
  if (t.dataset.mqn && A.mq) {
    const e = A.mq
      .read(false)
      .list.concat(A.mq.read(false).hist)
      .find((z: any) => z.id === t.dataset.id);
    if (!e) return;
    const D = mqDraft(e),
      k = t.dataset.mqn;
    if (k === 'note' || k === 'tip') D[k] = t.value;
    else {
      const z = D.docs[+t.dataset.i];
      if (z) z[k === 'doc-t' ? 't' : 'u'] = t.value;
    }
    if (!D.dirty) {
      D.dirty = true;
      K.rerender();
    }
    if (k === 'note') mqAutoSave(e);
    return;
  } /* Lời dặn, link: lưu khi rời ô (change), để học viên không thấy chữ đang gõ dở */
}
function doi(e: any) {
  const t = e.target;
  {
    const t = e.target;
    if (t && t.dataset && t.dataset.mqn && A.mq) {
      const ev = A.mq
        .read(false)
        .list.concat(A.mq.read(false).hist)
        .find((z: any) => z.id === t.dataset.id);
      if (ev) mqAutoSave(ev, true);
    }
  }
  /* Ghi chú lượt: chèn mẫu lời dặn, thêm tài liệu từ thư viện */
  if ((t.dataset.mqntpl != null || t.dataset.mqnlib != null) && A.mq && t.value !== '') {
    const ev = A.mq
      .read(false)
      .list.concat(A.mq.read(false).hist)
      .find((z: any) => z.id === t.dataset.id);
    if (!ev) return;
    const D = mqDraft(ev),
      C = A.mq.cfg();
    if (t.dataset.mqntpl != null) {
      const s = String((C.noteTpl || [])[+t.value] || '');
      D.tip = D.tip ? D.tip.replace(/\s+$/, '') + '\n' + s : s;
    } else if (t.value === 'link') D.docs.push({ t: '', u: '' });
    else {
      const z = (C.docLib || [])[+t.value];
      if (z && !D.docs.some((x: any) => x.u === z.u)) D.docs.push({ t: z.t || '', u: z.u || '' });
    }
    D.dirty = true;
    if (t.value !== 'link') mqAutoSave(ev);
    return K.rerender();
  }
  /* Tài khoản Mentor */
  if (t.dataset.mtd === 'on') {
    S.TEAMDEMO.tok = t.checked ? TEAMDEMO0.tok : '';
    S.teamDirty = true;
    S.demoDirty = true;
    return K.rerender();
  }
  if (t.dataset.mtd === 'id') {
    S.TEAMDEMO.id = t.value;
    S.teamDirty = true;
    S.demoDirty = true;
    return K.rerender();
  }
  if (t.dataset.mt && S.TEAM) {
    const m = S.TEAM[+t.dataset.i];
    if (!m) return;
    const k = t.dataset.mt;
    if (k === 'on') m.on = t.checked;
    else if (k === 'name') {
      m.name = t.value;
      return;
    } /* đã ghi lúc gõ; vẽ lại ở đây làm mất cú bấm nút ngay sau khi gõ tên */ else if (k === 'xung') m.xung = t.value === 'cô' ? 'cô' : 'thầy';
    else if (k === 'voice') m.voice = t.value === 'nam' ? 'nam' : 'nu';
    S.teamDirty = true;
    return K.rerender();
  }
  if (t.dataset.mqday != null) {
    const n = +t.dataset.mqday,
      D = (Array.isArray(K.W.MENTOR_ROOM.days) ? K.W.MENTOR_ROOM.days : []).map(Number).filter((x: any) => x !== n);
    if (t.checked) D.push(n);
    K.W.MENTOR_ROOM.days = [1, 2, 3, 4, 5, 6, 0].filter((x) => D.includes(x));
    K.markDirty();
    return;
  }
}
