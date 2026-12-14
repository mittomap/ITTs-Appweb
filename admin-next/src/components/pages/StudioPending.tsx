'use client';
/* Trình soạn trực quan (Khóa học, Luyện tập, Thi thử) chuyển sang ở giai đoạn 2.
   Trong lúc chờ, trang này liệt kê nội dung và mở bảng sửa chung cho từng phần. */
import Link from 'next/link';
import type { Json, JsonObject } from '@/lib/content/types';
import { SKILL } from '@/lib/schema/labels';
import { editHref, type StudioTab } from '@/lib/schema/routes';
import { useContent } from '@/state/ContentProvider';

const TABS: [StudioTab, string][] = [['khoa-hoc', 'Khóa học'], ['luyen-tap', 'Luyện tập'], ['thi-thu', 'Thi thử']];
const arr = (v: Json | undefined) => (Array.isArray(v) ? v : []) as JsonObject[];

export function StudioPending({ tab }: { tab: StudioTab }) {
  const { W } = useContent();
  const main = String(W.MAIN_COURSE || 'vstep-b1');
  const syl = (W.SYLLABUS || {}) as JsonObject, cs = (W.COURSE_SESSIONS || {}) as JsonObject;
  const cards: { tag: string; title: string; sub: string; href: string }[] =
    tab === 'khoa-hoc' ? arr(W.COURSES).map((c) => {
      const id = String(c.id), n = arr(syl[id]).length, has = id === main ? arr(W.VSTEP_SESSIONS).length : arr(cs[id]).length;
      return { tag: String(c.exam), title: String(c.title || c.exam + ' ' + c.target) + ' · ' + String(c.targetName || ''), sub: `${n} buổi trong lộ trình · ${has} buổi có nội dung`, href: id === main ? editHref('VSTEP_SESSIONS') : editHref('COURSE_SESSIONS', [id]) };
    })
    : tab === 'luyen-tap' ? Object.keys(SKILL).map((sk) => {
      const L = arr(W.PRACTICE).map((t, i) => [t, i] as const).filter(([t]) => t.skill === sk);
      return { tag: SKILL[sk], title: 'Đề luyện ' + SKILL[sk], sub: L.length + ' đề', href: L.length ? editHref('PRACTICE') : editHref('PRACTICE') };
    })
    : arr(W.MOCKS).map((m, i) => ({ tag: m.secs ? 'APTIS' : 'VSTEP', title: String(m.title || m.id), sub: String(m.theme || ''), href: editHref('MOCKS', [i]) }));
  return (<>
    <nav className="ad-crumb" aria-label="Đường dẫn"><span>Soạn nội dung</span></nav>
    <div className="ad-ph"><div><h1>{TABS.find((t) => t[0] === tab)![1]} <span className="ad-tag amb">Trình soạn trực quan: giai đoạn 2</span></h1>
      <p className="ad-mute">Trình soạn kéo thả, xem trước như học viên đang được chuyển sang bản mới. Trong lúc chờ, bấm vào một mục để sửa bằng bảng.</p></div></div>
    <div className="ad-row" style={{ marginBottom: 16 }}>{TABS.map(([t, n]) => <Link key={t} className={'ad-btn sm ' + (t === tab ? 'pri' : 'ghost')} href={'/soan/' + t}>{n}</Link>)}</div>
    <div className="ad-stats">
      {cards.map((c, i) => <Link key={i} className="ad-stat" href={c.href}><small>{c.tag}</small><b style={{ fontSize: 17 }}>{c.title}</b><small>{c.sub}</small></Link>)}
    </div>
  </>);
}
