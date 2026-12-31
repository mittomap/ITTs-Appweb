import { A } from '../gio';
import { mqAnsD } from './cai-dat';
import { K, S } from './trang-thai';

/* Bản nháp ghi chú theo lượt (giữ khi trang vẽ lại) */
export const mqND: Record<string, any> = {};
/* Nháp gõ dở của Mentor (ghi chú, lời dặn, tài liệu của lượt; câu trả lời tin nhắn): ghi ngay vào máy này mỗi lần gõ, mỗi mục một khóa riêng
     (nhiều tab không xóa nháp của nhau). Tải lại trang thì hiện lại, nhưng chỉ khi bản trên máy chủ chưa đổi kể từ lúc bắt đầu gõ (base), để nháp cũ
     không đè ghi chú đã lưu ở máy khác. Lượt đang diễn ra: ghi chú còn tự gửi lên máy chủ như cũ (mqAutoSave). Gửi, lưu xong thì xóa nháp. docs/10 mục 25 "Tự lưu nháp" */
export const MQ_DK = 'itts-mqd:',
  mqDkOk: Record<string, boolean> = {};
/* Mốc của nháp: nội dung ghi chú, lời dặn, mức hiểu đang có trên máy chủ (không dùng giờ lưu, vì mỗi lần tự lưu giờ đổi) */
export const mqNb = (x: any) => String(x.note || '').trim() + '\u0001' + String(x.tip || '').trim() + '\u0001' + (+x.rate || 0);
/* Đăng xuất / mã bị thu hồi: xóa mọi nháp trên máy, Mentor sau dùng chung máy không thấy nháp, tổng kết ca của người trước */
export const mqDkClear = () => {
  S.mqBye = null;
  try {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith(MQ_DK)) localStorage.removeItem(k);
    });
  } catch (x) {
    /* bỏ qua */
  }
  [mqND, mqAnsD, mqDkOk].forEach((o) => Object.keys(o).forEach((k) => delete o[k]));
};
export const dkGet = (k: string) => {
  try {
    return JSON.parse(localStorage.getItem(MQ_DK + k) || 'null');
  } catch (e) {
    return null;
  }
};
export const dkSet = (k: string, o: any) => {
  try {
    if (o) localStorage.setItem(MQ_DK + k, JSON.stringify(Object.assign(o, { at: Date.now() })));
    else localStorage.removeItem(MQ_DK + k);
    mqDkOk[k] = !!o;
    return true;
  } catch (e) {
    mqDkOk[k] = false;
    return false;
  }
};
export const mqNdKeep = () =>
  Object.keys(mqND).forEach((id) => {
    const D = mqND[id];
    if (!D || typeof D !== 'object' || !('note' in D)) return;
    const k = 'n:' + id;
    if (D.dirty) dkSet(k, { d: { note: D.note, tip: D.tip, rate: D.rate, tags: D.tags, docs: D.docs, hw: D.hw }, base: D.base });
    else if (mqDkOk[k]) {
      dkSet(k, null);
      delete mqDkOk[k];
    }
  });
export const mqAnsBase = (a: any) => String((A.mq.cur(a) || {}).answer || '') + '|' + (a.status || '');
export const mqAnsGet = (a: any) => {
  if (mqAnsD[a.id] == null) {
    const o = dkGet('a:' + a.id);
    if (o && o.base === mqAnsBase(a) && a.status !== 'off') {
      mqAnsD[a.id] = o.v;
      mqDkOk['a:' + a.id] = true;
    } else if (o) dkSet('a:' + a.id, null);
  }
  return mqAnsD[a.id] != null ? mqAnsD[a.id] : (A.mq.cur(a) || {}).answer || '';
};
export const mqDraft = (e: any) => {
  if (mqND[e.id]) return mqND[e.id];
  const D = (mqND[e.id] = {
    note: e.note || '',
    tip: e.tip || '',
    rate: e.rate || 0,
    tags: (e.tags || []).slice(),
    docs: (e.docs || []).map((z: any) => Object.assign({}, z)),
    hw: e.hw ? Object.assign({}, e.hw) : null,
    dirty: false,
    base: mqNb(e),
  });
  /* Nháp còn trên máy (tải lại trang giữa chừng) và máy chủ chưa có bản mới hơn: hiện lại; lượt đang diễn ra thì gửi lên như khi đang gõ */
  const o = dkGet('n:' + e.id);
  if (o && o.d && o.base === D.base && !K.same(o.d, { note: D.note, tip: D.tip, rate: D.rate, tags: D.tags, docs: D.docs, hw: D.hw })) {
    Object.assign(D, o.d, { dirty: true });
    mqDkOk['n:' + e.id] = true;
    if (mqLive(e)) setTimeout(() => mqAutoSave(e), 0);
  } else if (o) dkSet('n:' + e.id, null);
  return D;
};
/* auto: tự lưu, không đụng bài luyện chưa bấm Giao bài / Lưu bài đã sửa; link sai thì báo ở dòng trạng thái, không bật thông báo */
export const mqNoteSave = (e: any, say: any, auto?: boolean) => {
  const D = mqDraft(e),
    docs = D.docs.map((z: any) => ({ t: String(z.t || '').trim(), u: String(z.u || '').trim() })).filter((z: any) => z.u);
  const bad = docs.find((z: any) => !/^https:\/\//.test(z.u));
  if (bad) {
    if (auto) D.bad = 1;
    else A.toast('Link tài liệu phải bắt đầu bằng https://');
    return false;
  }
  D.bad = 0;
  const hw = auto
    ? undefined
    : D.hw
      ? {
          t: D.hw.t,
          n: Math.max(1, Math.min(30, +D.hw.n || 10)),
          due: D.hw.due || '',
          msg: String(D.hw.msg || '')
            .trim()
            .slice(0, 300),
          b: D.hw.b == null ? null : D.hw.b,
          at: D.hw.at || Date.now(),
        }
      : e.hw
        ? ''
        : undefined;
  const base0 = D.base;
  A.mq.turnNote(e.id, Object.assign({ note: D.note.trim(), tip: D.tip.trim(), rate: D.rate || '', tags: D.tags, docs }, hw !== undefined ? { hw } : {}));
  D.dirty = false;
  D.docs = docs;
  D.sent = (D.sent || 0) + 1;
  D.fail = 0;
  const nth = D.sent;
  D.wait = 1;
  /* Máy chủ chưa nhận: giữ nháp trên máy, báo rõ, tự gửi lại sau 5 giây (lượt đã xong thì nút Lưu đỏ trở lại) */
  A.mq.sent().then((ok: any) => {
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
    A.toast('Chưa lưu được ghi chú của ' + (e.name || 'học viên') + '. Nháp vẫn giữ trên máy này.', { type: 'warn', key: 'mq-note' });
    const x = A.mq.read(false).list.find((z: any) => z.id === e.id);
    if (x && mqLive(x))
      setTimeout(() => {
        if (D.fail) mqAutoSave(x, true);
      }, 5000);
    else K.rerender();
  });
  D.base = mqNb(D); /* mốc mới = bản vừa gửi, nháp gõ tiếp sau đó vẫn hiện lại khi tải trang */
  K.log('Ghi chú lượt Mentor của ' + (e.name || e.id));
  if (say)
    A.toast(
      D.hw
        ? 'Đã lưu. Học viên thấy bài luyện được giao trong app'
        : D.tip || docs.length
          ? 'Đã lưu. Học viên thấy lời dặn và tài liệu trong app'
          : 'Đã lưu ghi chú',
    );
  return true;
};
/* Nút Lưu đổi theo trạng thái: chưa lưu = nút chính đỏ "Lưu"; đã lưu, chưa sửa gì = nút viền mờ "Đã lưu" (không còn nhãn đã lưu cạnh nút Lưu đỏ) */
/* Tự lưu (16/12/2026, anh: bớt nút): bấm mức hiểu, nhãn là lưu ngay; gõ ghi chú, lời dặn thì lưu sau 1,5 giây ngừng gõ. Chỉ còn dòng trạng thái nhỏ */
export const mqLive = (e: any) => e.status === 'in' || e.status === 'call';
export const mqNoteSt = () => {
  if (K.route === 'mentorq') K.rerender();
}; /* dòng Đang lưu, Đã lưu ở thẻ ghi chú: mqSaveBtn */
export const mqAutoSave = (e: any, now?: boolean) => {
  if (!mqLive(e)) return;
  /* lượt đã xong: chỉ lưu khi bấm Lưu */ clearTimeout(S.mqAutoT);
  const go = () => {
    const D = mqDraft(e);
    if (D.dirty && !mqNoteSave(e, false, true)) {
      if (D.bad) mqNoteSt();
      return;
    }
    if (!D.dirty) mqNoteSt();
  };
  if (now) go();
  else S.mqAutoT = window.setTimeout(go, 1500);
};
export const mqStars = (n: number) => (n ? '★'.repeat(n) + '☆'.repeat(5 - n) : '');
export const MQT = () => A.QTYPES || {};
export const mqTypeAvail = (t: any) => (A.allQs ? A.allQs().filter((x: any) => x.t === t).length : 0);
export const mqWeakest = (P: any) => {
  const L = (P && P.wt) || [];
  return L.filter((w: any) => w[3] && w[2] && w[1] / w[2] < 0.8).sort((a: any, b: any) => a[1] / a[2] - b[1] / b[2])[0] || null;
};
/* Gọn (16/12/2026): chỉ hiện các dạng đủ dữ liệu, yếu nhất trước, tối đa 4; các dạng chưa đủ gộp một dòng.
     Gợi ý chỉ là chữ (nút giao bài nằm một chỗ ở thẻ Ghi chú, mục Gửi kèm) */
/* Giao bài luyện (gọn cho lúc đang gọi, 16/12/2026): chưa giao thì 1 chạm vào dạng yếu là giao luôn (lưu ngay, học viên thấy ngay);
     đã giao thì chỉ một dòng tóm tắt kèm Sửa, Bỏ; bấm Sửa mới hiện các ô chọn dạng, số câu, hạn, lời dặn */
/* Hồ sơ học viên: tên bài làm gọn cho Mentor đọc lướt. "Reading mini test 2 (có bộ đếm)" → Đọc · Mini test 2; "Thi thử · Đề 1 (Nghe + Đọc)" → Thi thử · Đề 1 (Nghe + Đọc) */
export const MQ_SK: Record<string, string> = { reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói', mock: 'Thi thử' };
export const mqTestLabel = (t: any) => {
  let n = String(t.n || '')
      .replace(/\s*\(có (?:bộ đếm|bấm giờ)\)/i, '')
      .trim(),
    k = MQ_SK[t.k] || '';
  const m = n.match(/^(thi thử[^·]*)·\s*/i);
  if (m) {
    k = m[1].trim().replace(/^thi thử/i, 'Thi thử');
    n = n.slice(m[0].length);
  } /* giữ bậc: "Thi thử A2" */
  const w = n.match(/^(reading|listening|writing|speaking)\s+/i);
  if (w) {
    k = k || MQ_SK[w[1].toLowerCase()];
    n = n.slice(w[0].length);
  }
  n = n.replace(/^thi thử\s*/i, '') || n;
  if (!k && /thi thử/i.test(String(t.n))) k = 'Thi thử';
  return { k: k || 'Bài làm', n: n ? n[0].toUpperCase() + n.slice(1) : '' };
};

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  try {
    Object.keys(localStorage).forEach((k) => {
      if (!k.startsWith(MQ_DK)) return;
      let o = null;
      try {
        o = JSON.parse(localStorage.getItem(k) || 'null');
      } catch (e) {
        o = null;
      }
      if (!o || Date.now() - (+o.at || 0) > 3 * 864e5) localStorage.removeItem(k);
    });
  } catch (e) {
    /* bỏ qua */
  }
  addEventListener('pagehide', () => mqNdKeep());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) mqNdKeep();
  });
}
