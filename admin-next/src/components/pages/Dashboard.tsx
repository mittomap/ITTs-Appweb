'use client';
/* Bảng điều khiển: số liệu nội dung, thay đổi chưa xuất bản, hoạt động gần đây, đi nhanh tới các mục. */
import Link from 'next/link';
import type { Json, JsonObject } from '@/lib/content/types';
import { KEY_NAME } from '@/lib/schema/labels';
import { SECTIONS, secOfKey } from '@/lib/schema/sections';
import { editHref, secHref } from '@/lib/schema/routes';
import { Icon, type IconName } from '@/components/ui/icons';
import { useContent } from '@/state/ContentProvider';

const count = (f: () => number) => { try { return f(); } catch { return 0; } };
const STUDIO_HREF: Record<string, string> = { VSTEP_SESSIONS: '/soan/khoa-hoc', PRACTICE: '/soan/luyen-tap', MOCKS: '/soan/thi-thu' };

export function Dashboard() {
  const { W, draftKeys, log } = useContent();
  const arr = (v: Json | undefined) => (Array.isArray(v) ? v : []) as JsonObject[];
  const obj = (v: Json | undefined) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}) as JsonObject;
  const S: [string, string | number, string][] = [
    ['Khóa học', arr(W.COURSES).length, 'COURSES'],
    ['Buổi có nội dung', arr(W.VSTEP_SESSIONS).length + ' / ' + arr(obj(W.SYLLABUS)['vstep-b1']).length, 'VSTEP_SESSIONS'],
    ['Câu trong buổi học', count(() => arr(W.VSTEP_SESSIONS).reduce((t, s) => t + arr(s.parts).reduce((u, p) => u + arr(p.pages).length, 0), 0)), 'VSTEP_SESSIONS'],
    ['Đề luyện tập', arr(W.PRACTICE).length, 'PRACTICE'],
    ['Câu hỏi luyện tập', count(() => arr(W.PRACTICE).reduce((t, x) => t + arr(x.qs).length, 0)), 'PRACTICE'],
    ['Đề thi thử', arr(W.MOCKS).length, 'MOCKS'],
    ['Từ trong Bộ sưu tập', count(() => arr(W.VTOPICS).reduce((t, x) => t + arr(x.words).length, 0)), 'VTOPICS'],
    ['Phản ánh mới', 0, secHref('reports')],
    ['Module', Object.keys(obj(W.MODULES)).length, 'MODULES'],
    ['Câu thoại của các bé', count(() => Object.values(obj(W.BUDDIES)).reduce<number>((t, b) => t + Object.values(obj((b as JsonObject).lines)).flat().length, 0) + Object.values(obj(W.BUBBLES)).reduce<number>((t, b) => t + Object.values(obj(b)).flat().length, 0)), 'BUDDIES']
  ];
  const dr = draftKeys(), recent = log.slice(-5).reverse();
  return (<>
    <div className="ad-ph"><div><h1>Bảng điều khiển</h1><p className="ad-mute">Quản lý toàn bộ nội dung học viên nhìn thấy trong app. Sửa xong bấm Lưu, mở app để xem trước, rồi xuất bản.</p></div></div>
    <div className="ad-stats">
      {S.map((s) => <Link key={s[0]} className="ad-stat" href={s[2][0] === '/' ? s[2] : STUDIO_HREF[s[2]] || editHref(s[2])}><small>{s[0]}</small><b>{s[1]}</b></Link>)}
    </div>
    <div className="ad-cols">
      <section className="ad-card">
        <div className="ad-ch"><h2>Thay đổi chưa xuất bản</h2>{dr.length > 0 && <Link className="ad-btn pri sm" href={secHref('publish')}>Xuất bản</Link>}</div>
        {dr.length ? <><ul className="ad-ul">{dr.map((k) => <li key={k}><Link href={editHref(k)}>{KEY_NAME[k] || k}</Link><span className="ad-mute">{secOfKey(k)?.g || ''}</span></li>)}</ul>
          <p className="ad-help">Bản nháp lưu trên máy chủ, học viên chưa thấy. Bấm Xuất bản để đưa lên app.</p></>
          : <p className="ad-mute">Không có thay đổi nào. Nội dung đang khớp với bản xuất bản.</p>}
      </section>
      <section className="ad-card">
        <div className="ad-ch"><h2>Hoạt động gần đây</h2><Link className="ad-btn ghost sm" href={secHref('history')}>Xem tất cả</Link></div>
        {recent.length ? <ul className="ad-ul">{recent.map((x, i) => <li key={i}><span>{x.what}</span><span className="ad-mute">{new Date(x.at).toLocaleString('vi-VN')}</span></li>)}</ul> : <p className="ad-mute">Chưa có thay đổi nào.</p>}
      </section>
    </div>
    <section className="ad-card"><h2>Đi nhanh tới</h2>
      <div className="ad-quick">
        {SECTIONS.slice(1, -1).filter((g) => !g.hidden).map((g) => (
          <div key={g.g}><h3>{g.ic && <Icon name={g.ic as IconName} />} {g.g}</h3>{g.items.filter((s) => !s.hidden).map((s) => <Link key={s.id} href={secHref(s.id)}>{s.name}</Link>)}</div>
        ))}
      </div>
    </section>
  </>);
}
