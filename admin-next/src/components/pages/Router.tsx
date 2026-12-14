'use client';
/* Chọn trang theo đường dẫn. Thêm trang riêng mới: thêm một nhánh ở PAGES. */
import { useParams } from 'next/navigation';
import type { ReactNode } from 'react';
import { SEC } from '@/lib/schema/sections';
import { parseRoute } from '@/lib/schema/routes';
import { EditPage } from '@/components/editor/EditPage';
import { MultiPage } from '@/components/editor/MultiPage';
import { useSearch } from '@/components/shell/AdminShell';
import { Dashboard } from './Dashboard';
import { HistoryPage, PublishPage } from './Publish';
import { NotFoundPage, PendingPage } from './Pending';
import { SearchResults } from './Search';
import { StudioPending } from './StudioPending';

const PAGES: Record<string, () => ReactNode> = {
  dash: () => <Dashboard />,
  publish: () => <PublishPage />,
  history: () => <HistoryPage />
};

export function Router() {
  const params = useParams<{ slug?: string[] }>();
  const search = useSearch();
  if (search.active) return <SearchResults q={search.q} />;
  const r = parseRoute(params.slug || []);
  if (r.kind === 'edit') return <EditPage key={r.key} k={r.key} path={r.path} />;
  if (r.kind === 'studio') return <StudioPending tab={r.tab} />;
  if (r.kind === 'page') {
    if (PAGES[r.id]) return PAGES[r.id]();
    const s = SEC[r.id];
    if (s && s.keys) return <MultiPage sec={s} />;
    return <PendingPage id={r.id} />;
  }
  return <NotFoundPage />;
}
