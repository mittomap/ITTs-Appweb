'use client';
/* Một ô nhập cho một giá trị đơn, tự chọn kiểu theo dữ liệu và tên trường (giống input() của admin cũ):
   công tắc (đúng/sai), số (kèm số tiền / phần trăm), màu, ảnh bìa, ô chọn, chữ dài, chữ ngắn. */
import { useEffect, useRef, useState } from 'react';
import type { ContentKey } from '@/lib/content/keys';
import type { Json, Path, Scalar } from '@/lib/content/types';
import { KIND } from '@/lib/schema/labels';
import { LONG } from '@/lib/schema/labels';
import { enumOf, TOURISH } from '@/lib/schema/enums';
import { money } from '@/lib/format/money';
import { accentSet } from '@/lib/format/accent';
import { useContent } from '@/state/ContentProvider';
import { useFeedback } from '@/components/ui/feedback';

const HEX = /^#[0-9a-f]{3}([0-9a-f]{3})?$/i;
const full = (s: string) => (s.length === 4 ? '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3] : s);

/** Ô số: cho gõ dở (ô trống, dấu trừ) mà không ghi giá trị sai vào dữ liệu */
function NumberInput({ value, label, onChange }: { value: number; label: string; onChange: (n: number) => void }) {
  const [t, setT] = useState(String(value));
  useEffect(() => { if (+t !== value || t === '') setT(String(value)); }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return <input className="ad-in num" type="number" step="any" aria-label={label} value={t}
    onChange={(e) => { setT(e.target.value); const x = e.target.value; if (x !== '' && !isNaN(+x)) onChange(+x); }} />;
}

export function AccentPreview({ color }: { color: string }) {
  const S = accentSet(color);
  return (
    <div className="ad-acc">
      <span className="ad-acc-b" style={{ background: S.ac, boxShadow: '0 3px 0 ' + S.acD }}>Học tiếp</span>
      <span className="ad-acc-t" style={{ background: S.acT, color: S.acI }}>Đang chọn</span>
      <span className="ad-acc-d" style={{ color: S.dI }}>Chế độ tối</span>
      <small>Tương phản {S.ratio}:1 (đạt AA){S.adjusted ? `. Màu gốc quá nhạt, app dùng ${S.ac}` : ''}</small>
    </div>
  );
}

export function FieldInput({ k: key, path, v, name, label }: { k: ContentKey; path: Path; v: Scalar; name: string | number; label?: string }) {
  const store = useContent();
  const { toast } = useFeedback();
  const set = (x: Json) => store.set(key, path, x);
  const al = String(label || name || 'Giá trị');
  const fileRef = useRef<HTMLInputElement>(null);
  const k = String(name);

  if (typeof v === 'boolean') return (
    <label className="ad-sw"><input type="checkbox" aria-label={al} checked={v} onChange={(e) => set(e.target.checked)} /><i /><span>{label || ''}</span></label>
  );
  if (typeof v === 'number') {
    const isMoney = /price|PRICE|Giá/.test(k + (label || ''));
    const isPct = k === 'rate' || (/OFF|DISCOUNT/.test(key) && !path.length);
    return (<>
      <NumberInput value={v} label={al} onChange={set} />
      {isMoney ? <small className="ad-hint">{money(v)}</small> : isPct ? <small className="ad-hint">{Math.round(v * 100)}%</small> : null}
    </>);
  }
  const s = v == null ? '' : String(v);
  if (k === 'accent' && (!s || HEX.test(s))) return (<>
    <span className="ad-color">
      <input type="color" aria-label={al + ' (chọn màu)'} value={accentSet(s).ac} onChange={(e) => set(e.target.value)} />
      <input className="ad-in" aria-label={al} value={s} spellCheck={false} placeholder="Trống: dùng Màu chính" onChange={(e) => set(e.target.value)} />
    </span>
    <AccentPreview color={s} />
  </>);
  if (HEX.test(s)) return (
    <span className="ad-color">
      <input type="color" aria-label={al + ' (chọn màu)'} value={full(s)} onChange={(e) => set(e.target.value)} />
      <input className="ad-in" aria-label={al} value={s} spellCheck={false} onChange={(e) => set(e.target.value)} />
    </span>
  );
  if (k === 'cover') {
    /* Ảnh tải lên thu nhỏ còn 900×300 (giống admin cũ). Bản thật: tải lên kho ảnh (Supabase Storage) rồi lưu link. */
    const onFile = (f?: File) => {
      if (!f) return;
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        const W2 = 900, H2 = 300, cv = document.createElement('canvas'); cv.width = W2; cv.height = H2;
        const r = Math.max(W2 / img.width, H2 / img.height), w = img.width * r, h = img.height * r;
        cv.getContext('2d')!.drawImage(img, (W2 - w) / 2, (H2 - h) / 2, w, h); URL.revokeObjectURL(url);
        set(cv.toDataURL('image/jpeg', 0.78)); toast('Đã đặt ảnh bìa, bấm Lưu để giữ');
      };
      img.onerror = () => toast('Không đọc được ảnh này'); img.src = url;
    };
    return (
      <div className="ad-cover">
        <div className="ad-cv-prev">{s ? <img src={s} alt="Ảnh bìa hiện tại" /> : <span>Đang dùng bìa mặc định theo màu khóa</span>}</div>
        <div className="ad-cv-ctl">
          <input className="ad-in" aria-label={al} value={s.startsWith('data:') ? '' : s} placeholder="Dán link ảnh (https://…)" spellCheck={false} onChange={(e) => set(e.target.value)} />
          <label className="ad-btn ghost sm">Tải ảnh lên<input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} /></label>
          {s && <button type="button" className="ad-btn ghost sm" onClick={() => set('')}>Dùng bìa mặc định</button>}
        </div>
        <small className="ad-hint">Tỉ lệ khoảng 3:1, ví dụ 1200×400. Ảnh tải lên được thu nhỏ còn 900×300.</small>
      </div>
    );
  }
  const [EL, EN] = enumOf(key, k, { courses: store.W.COURSES, centers: store.W.EXAM_CENTERS });
  if (EL && (EL.includes(s) || (TOURISH(key) && EN))) return (
    <select className="ad-in" aria-label={al} value={EL.includes(s) ? s : ''} onChange={(e) => set(e.target.value)}>
      {!EL.includes(s) && <option value="">Chọn…</option>}
      {EL.map((o) => <option key={o} value={o}>{EN && EN[o] ? EN[o] : o}</option>)}
    </select>
  );
  if (k === 'kind' && KIND[s]) return <span className="ad-ro">{KIND[s]}</span>;
  if (s.length > 70 || s.includes('\n') || LONG.includes(k)) {
    const rows = Math.min(12, Math.max(2, Math.ceil(s.length / 90) + (s.split('\n').length - 1)));
    return <textarea className="ad-in ad-ta" aria-label={al} rows={rows} value={s} onChange={(e) => { set(e.target.value); e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 2 + 'px'; }} />;
  }
  return <input className={'ad-in' + (k === 'id' ? ' mono' : '')} aria-label={al} value={s} spellCheck={k === 'id' ? false : undefined} onChange={(e) => set(e.target.value)} />;
}
