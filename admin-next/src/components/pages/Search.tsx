'use client';
/* Kết quả tìm trong toàn bộ nội dung (bỏ dấu, không phân biệt hoa thường), tối đa 80 kết quả. */
import Link from 'next/link';
import { CONTENT_KEYS, type ContentKey } from '@/lib/content/keys';
import type { Json, Path } from '@/lib/content/types';
import { isScalar } from '@/lib/content/types';
import { KEY_NAME } from '@/lib/schema/labels';
import { crumbLabel, getIn, norm } from '@/lib/schema/paths';
import { editHref } from '@/lib/schema/routes';
import { useContent } from '@/state/ContentProvider';
import { useLabelCtx } from '@/components/editor/parts';

export function SearchResults({ q }: { q: string }) {
  const { W } = useContent();
  const lc = useLabelCtx();
  const nq = norm(q.trim()), out: [ContentKey, Path, string][] = [];
  const walk = (key: ContentKey, path: Path, v: Json) => {
    if (out.length >= 80) return;
    if (isScalar(v)) { if (v != null && norm(v).includes(nq)) out.push([key, path, String(v)]); return; }
    if (Array.isArray(v)) v.forEach((x, i) => walk(key, path.concat(i), x));
    else Object.keys(v).forEach((k) => { if (norm(k).includes(nq) && !isScalar(v[k])) out.push([key, path.concat(k), k]); walk(key, path.concat(k), v[k]); });
  };
  CONTENT_KEYS.forEach((k) => { if (W[k] !== undefined) walk(k, [], W[k] as Json); });
  /* Mở tới nút gần nhất có trang sửa riêng (bỏ qua các ô đơn và dòng ngắn) */
  const target = (key: ContentKey, path: Path) => {
    let p = path.slice(0, -1);
    while (p.length) {
      const root = W[key] as Json, par = getIn(root, p.slice(0, -1)), v = getIn(root, p);
      if (!isScalar(v) && !(Array.isArray(v) && v.every(isScalar)) && !(Array.isArray(v) && Array.isArray(par) && v.every(isScalar) && v.length <= 4)) break;
      p = p.slice(0, -1);
    }
    return p;
  };
  const hl = (s: string) => {
    const n = norm(s), i = n.indexOf(nq);
    if (i < 0) return <>{s.slice(0, 140)}</>;
    const a = Math.max(0, i - 50);
    return <>{a ? '…' : ''}{s.slice(a, i)}<mark>{s.slice(i, i + nq.length)}</mark>{s.slice(i + nq.length, i + nq.length + 80)}{s.length > i + nq.length + 80 ? '…' : ''}</>;
  };
  return (<>
    <div className="ad-ph"><div><h1>Kết quả tìm “{q}”</h1><p className="ad-mute">{out.length >= 80 ? 'Hơn 80' : out.length} kết quả trong toàn bộ nội dung.</p></div></div>
    <section className="ad-card flush"><ul className="ad-res">
      {out.length ? out.map(([k, p, s], i) => { const t = target(k, p); return (
        <li key={i}><Link href={editHref(k, t)}><small>{KEY_NAME[k] || k}{t.map((_, j) => ' › ' + crumbLabel(k, W[k] as Json, t, j, lc)).join('')}</small><span>{hl(s)}</span></Link></li>
      ); }) : <li className="ad-empty">Không tìm thấy.</li>}
    </ul></section>
  </>);
}
