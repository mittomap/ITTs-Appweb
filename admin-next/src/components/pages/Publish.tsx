'use client';
/* Xuất bản & sao lưu, Lịch sử thay đổi */
import { useRef } from 'react';
import { KEY_NAME } from '@/lib/schema/labels';
import { api } from '@/lib/api';
import { useFeedback } from '@/components/ui/feedback';
import { useContent } from '@/state/ContentProvider';

export function PublishPage() {
  const store = useContent();
  const { confirm, toast } = useFeedback();
  const fileRef = useRef<HTMLInputElement>(null);
  const dr = store.draftKeys(), dirty = store.dirtyKeys();
  const publish = async () => {
    if (dirty.length) { toast('Còn thay đổi chưa lưu. Bấm Lưu thay đổi trước khi xuất bản.'); return; }
    if (!dr.length) { toast('Không có bản nháp nào để xuất bản.'); return; }
    if (!(await confirm({ title: 'Xuất bản cho mọi học viên?', text: <p>{dr.length} mục ({dr.map((k) => KEY_NAME[k] || k).join(', ')}) sẽ áp cho mọi học viên.</p>, ok: 'Xuất bản' }))) return;
    try { await store.publish(); toast('Đã xuất bản.'); } catch (e) { toast('Chưa xuất bản được: ' + (e as Error).message); }
  };
  const drop = async () => {
    if (!(await confirm({ title: 'Bỏ toàn bộ bản nháp?', text: <p>Mọi thay đổi chưa xuất bản sẽ mất. Không hoàn tác được.</p>, ok: 'Bỏ bản nháp' }))) return;
    await store.dropDraft(); toast('Đã bỏ bản nháp.');
  };
  const onImport = (f?: File) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { const n = store.importBackup(JSON.parse(String(r.result))); if (!n) throw new Error(); toast('Đã nạp ' + n + ' mục. Kiểm tra rồi bấm Lưu thay đổi.'); } catch { toast('File không đúng định dạng sao lưu.'); } };
    r.readAsText(f);
    if (fileRef.current) fileRef.current.value = '';
  };
  return (<>
    <div className="ad-ph"><div><h1>Xuất bản & sao lưu</h1><p className="ad-mute">Bản nháp lưu trên máy chủ, chỉ người quản trị thấy. Xuất bản thì mọi học viên thấy nội dung mới.</p></div></div>
    <section className="ad-card"><h2>1. Xem trước</h2><p>Mở trang cần kiểm tra trong trình soạn hoặc bảng sửa nội dung, đối chiếu kỹ trước khi xuất bản. Xem trước trực tiếp trên app sẽ có khi app học viên nối cùng máy chủ.</p></section>
    <section className="ad-card"><h2>2. Xuất bản cho mọi học viên</h2>
      <p>{dr.length ? <>Có <b>{dr.length}</b> mục là bản nháp chưa xuất bản.</> : 'Không có bản nháp nào chưa xuất bản.'}{dirty.length > 0 && <> Còn <b>{dirty.length}</b> mục chưa lưu.</>}</p>
      <div className="ad-row"><button className="ad-btn pri" onClick={publish}>Xuất bản</button><a className="ad-btn ghost" href={api.publishedFileUrl}>Tải file content-data.js</a></div>
      <p className="ad-help">Trong thời gian app học viên còn chạy trên GitHub Pages, có thể tải file content-data.js (gồm cả bản nháp) và thay file cùng tên ở thư mục gốc của website.</p>
    </section>
    <section className="ad-card"><h2>3. Sao lưu và khôi phục</h2>
      <div className="ad-row">
        <a className="ad-btn ghost" href={api.backupUrl}>Tải bản sao lưu (.json)</a>
        <label className="ad-btn ghost">Nhập từ file sao lưu<input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={(e) => onImport(e.target.files?.[0])} /></label>
        <button className="ad-btn ghost danger" onClick={drop}>Bỏ toàn bộ bản nháp</button>
      </div>
      <p className="ad-help">Bản sao lưu chứa mọi nội dung khác nội dung gốc. Nhập file sẽ đưa nội dung vào bản đang sửa để bạn xem lại, bấm Lưu rồi mới xuất bản.</p>
    </section>
  </>);
}

export function HistoryPage() {
  const { log } = useContent();
  const L = log.slice().reverse();
  return (<>
    <div className="ad-ph"><div><h1>Lịch sử thay đổi</h1><p className="ad-mute">50 lần lưu gần nhất.</p></div></div>
    <section className="ad-card flush"><div className="ad-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table className="ad-tbl">
      <thead><tr><th>Thời gian</th><th>Thay đổi</th></tr></thead>
      <tbody>{L.length ? L.map((x, i) => <tr key={i}><td className="ad-nowrap">{new Date(x.at).toLocaleString('vi-VN')}</td><td>{x.what}</td></tr>)
        : <tr><td colSpan={2} className="ad-empty">Chưa có lần lưu nào. Mỗi lần bấm Lưu khi sửa nội dung sẽ được ghi lại ở đây.</td></tr>}</tbody>
    </table></div></section>
  </>);
}
