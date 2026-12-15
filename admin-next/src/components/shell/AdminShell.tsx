'use client';
/* Khung trang quản trị: menu bên trái, thanh trên (tìm kiếm, Mở app, Hướng dẫn), thanh lưu thay đổi ở dưới.
   Giữ nguyên bố cục và lớp CSS của admin cũ (ad-side, ad-top, ad-save...). */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { KEY_NAME } from '@/lib/schema/labels';
import { SEC, SECTIONS, secOfKey } from '@/lib/schema/sections';
import { parseRoute, secHref } from '@/lib/schema/routes';
import { Icon, type IconName } from '@/components/ui/icons';
import { useFeedback } from '@/components/ui/feedback';
import { useContent } from '@/state/ContentProvider';
import type { ContentStore } from '@/state/content-store';

/** Link app học viên (đặt NEXT_PUBLIC_APP_URL khi triển khai) */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://mittomap.github.io/itts-appweb/';

const SearchCtx = createContext<{ q: string; active: boolean; clear: () => void }>({ q: '', active: false, clear: () => {} });
export const useSearch = () => useContext(SearchCtx);

/** Lưu bản đang sửa, báo mã trùng nếu có (dùng chung cho thanh lưu và phím Ctrl+S) */
export function useSave() {
  const store = useContent();
  const { confirm, toast } = useFeedback();
  return async (s: ContentStore = store) => {
    const dk = s.dirtyKeys(); if (!dk.length || s.saving) return;
    const ids = s.duplicateIds(dk);
    if (ids.length) { await confirm({ title: 'Có mã bị trùng', text: <p>Mỗi mục cần một mã riêng. Hãy sửa: {ids.join(', ')}</p>, ok: 'Để tôi sửa', cancel: false }); return; }
    try { await s.save(); toast('Đã lưu vào bản nháp. Xuất bản để học viên thấy.'); } catch (e) { toast('Chưa lưu được: ' + (e as Error).message); }
  };
}

function Nav({ path }: { path: string }) {
  const store = useContent();
  const r = parseRoute(path.split('/').filter(Boolean));
  const dk = store.dirtyKeys(), drk = store.draftKeys();
  const onId = r.kind === 'page' ? r.id : r.kind === 'edit' ? (secOfKey(r.key) || { id: r.key }).id : r.kind === 'studio' ? { 'khoa-hoc': 'soan-kh', 'luyen-tap': 'soan-lt', 'thi-thu': 'soan-tt' }[r.tab] : '';
  return (<>
    {SECTIONS.filter((g) => !g.hidden).map((g) => (
      <div className="ad-g" key={g.g}><div className="ad-gh">{g.g}</div>
        {g.items.filter((s) => !s.hidden).map((s) => {
          const ic = (s.ic || g.ic) as IconName | undefined;
          const special = ['dash', 'guide', 'sotay', 'publish', 'history', 'reports', 'consults', 'examregs', 'pace'].includes(s.id) || !!s.href;
          const ch = special ? 0 : (s.keys || [s.id]).filter((k) => (drk as string[]).includes(k) || (dk as string[]).includes(k)).length;
          const on = onId === s.id;
          return (
            <Link key={s.id} href={secHref(s.id)} className={'ad-ni' + (on ? ' on' : '')} aria-current={on ? 'page' : undefined}>
              {ic && <Icon name={ic} />}<span>{s.name}</span>{ch > 0 && <i className="ad-dot" title="Có thay đổi chưa xuất bản" />}
            </Link>
          );
        })}
      </div>
    ))}
  </>);
}

export function AdminShell({ children }: { children: ReactNode }) {
  const store = useContent();
  const save = useSave();
  const { toast } = useFeedback();
  const pathname = usePathname() || '/';
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const qRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); setQ(''); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.body.classList.toggle('ad-open', open); }, [open]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); save(); }
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement as HTMLElement | null)?.tagName || '')) { e.preventDefault(); qRef.current?.focus(); }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [save]);
  /* Tiêu đề tab theo trang đang mở */
  useEffect(() => {
    const r = parseRoute(pathname.split('/').filter(Boolean));
    const name = q.trim().length >= 2 ? 'Tìm kiếm' : r.kind === 'edit' ? KEY_NAME[r.key] || r.key : r.kind === 'page' && r.id !== 'dash' ? SEC[r.id]?.name : r.kind === 'studio' ? 'Soạn nội dung' : '';
    document.title = (name ? name + ' · ' : '') + 'Quản trị · The Tutors';
  }, [pathname, q]);

  const dk = store.dirtyKeys();
  const searching = q.trim().length >= 2;
  return (
    <SearchCtx.Provider value={{ q, active: searching, clear: () => setQ('') }}>
      <div id="admin">
        <aside className="ad-side" id="ad-side">
          <Link className="ad-brand" href="/"><img src="/logo.png" alt="The Tutors" /><span>Quản trị nội dung</span></Link>
          <nav aria-label="Mục quản trị"><Nav path={pathname} /></nav>
        </aside>
        <div className="ad-scrim" onClick={() => setOpen(false)} />
        <div className="ad-main">
          <header className="ad-top">
            <button className="ad-ib ad-menu" aria-label="Mở menu" onClick={() => setOpen(!open)}><Icon name="menu" /></button>
            <label className="ad-search"><Icon name="search" />
              <input ref={qRef} id="ad-q" type="search" placeholder="Tìm trong toàn bộ nội dung…" autoComplete="off" aria-label="Tìm trong toàn bộ nội dung"
                value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
            </label>
            <a className="ad-btn ghost" href={APP_URL} target="_blank" rel="noopener"><Icon name="ext" /> Mở app</a>
            <Link className="ad-btn ghost" href={secHref('guide')}><Icon name="help" /> Hướng dẫn</Link>
          </header>
          <main className="ad-content" id="ad-content" data-focus={focus ? '1' : undefined}>
            {store.error ? <section className="ad-card"><h2>Chưa nạp được nội dung</h2><p className="ad-mute">{store.error}. Kiểm tra máy chủ rồi tải lại trang.</p></section>
              : !store.ready ? <section className="ad-card"><p className="ad-mute">Đang nạp nội dung…</p></section> : children}
          </main>
          {dk.length > 0 && (
            <div className="ad-save" role="region" aria-label="Thay đổi chưa lưu">
              <span><b>{dk.length}</b> mục có thay đổi chưa lưu: {dk.map((k) => KEY_NAME[k] || k).join(', ')}</span>
              <div>
                <button className="ad-btn ghost" onClick={() => { store.revert(); toast('Đã hoàn tác các thay đổi chưa lưu'); }}><Icon name="undo" /> Hoàn tác</button>
                <button className="ad-btn pri" disabled={store.saving} onClick={() => save()}>{store.saving ? 'Đang lưu…' : 'Lưu thay đổi'}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </SearchCtx.Provider>
  );
}
