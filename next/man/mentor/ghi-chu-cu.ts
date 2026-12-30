import type { CauGui } from './kieu';
import { A, cfg } from './gio';
import { consent } from './hang-cho';

/* Bỏ sổ "Hỏi giáo viên" cũ (ghi chú cuối buổi, L.notes): câu đã ghi có nội dung chuyển thành tin nhắn gửi Mentor, không để mất.
   Dòng chỉ có chỗ học mà chưa ghi gì (vd. "Phần 2 (Noticing), hoạt động 3: ") thì bỏ; có chữ thì giữ dù ngắn. Kỹ năng đoán theo tên phần và chữ đã ghi.
   Chạy một lần mỗi khi còn ghi chú cũ. */
export const migrateNotes = () => {
  if (!A.store || !consent()) return; /* chưa đồng ý gửi cho Mentor: ghi chú vẫn ở trên máy, chuyển sau khi đồng ý */
  const st = A.store.get(),
    Ls = st.lessons || {},
    moved: CauGui[] = [];
  let changed = false;
  Object.keys(Ls).forEach((sid) => {
    const L = Ls[sid];
    if (!L || !Array.isArray(L.notes) || !L.notes.length) return;
    const S = A.findSession && A.findSession(sid);
    L.notes.forEach((n: number) => {
      const t = String(n || '').trim(),
        m = t.match(/^(Phần \d+[^:]*):\s*(.*)$/),
        body = (m ? m[2] : t).trim();
      if (!body) return;
      const g = ((m ? m[1] : '') + ' ' + body).toLowerCase(),
        sk = cfg().skills || [];
      const skill = /read|đọc/.test(g)
        ? 'Đọc'
        : /listen|nghe/.test(g)
          ? 'Nghe'
          : /writ|viết/.test(g)
            ? 'Viết'
            : /speak|nói|pronun|phát âm/.test(g)
              ? 'Nói'
              : /vocab|grammar|ngữ pháp|từ vựng|noticing/.test(g)
                ? 'Ngữ pháp, từ vựng'
                : '';
      moved.push({
        skill: sk.includes(skill) ? skill : 'Câu hỏi',
        text: body,
        ctx: { where: (S ? 'Bài ' + S.no : '') + (m ? (S ? ' · ' : '') + m[1] : '') },
        from: 'note',
        back: [sid, String(n)],
      });
    });
    L.notes = [];
    changed = true;
  });
  if (!changed) return;
  A.store.save();
  moved.forEach((q) => {
    A.mq.ask(q);
    A.mq.sent().then((ok: boolean) => {
      if (ok || !q.back) return;
      const L = A.store!.lesson(q.back[0]);
      (L.notes = L.notes || []).push(q.back[1]);
      A.store!.save();
    });
  }); /* chưa gửi được thì trả ghi chú về chỗ cũ, lần mở app sau gửi lại */
};
