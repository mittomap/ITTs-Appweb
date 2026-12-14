'use client';
/* Đưa bản làm việc (ContentStore) cho mọi trang. Nạp dữ liệu một lần khi mở trang quản trị. */
import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { ContentStore } from './content-store';

const StoreCtx = createContext<ContentStore | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new ContentStore());
  useEffect(() => { store.load(); }, [store]);
  /* Rời trang khi còn thay đổi chưa lưu thì trình duyệt hỏi lại */
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (store.dirtyKeys().length) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [store]);
  return <StoreCtx.Provider value={store}>{children}</StoreCtx.Provider>;
}

/** Bản làm việc; component dùng hook này vẽ lại mỗi khi dữ liệu đổi */
export function useContent(): ContentStore {
  const s = useContext(StoreCtx);
  if (!s) throw new Error('useContent cần ContentProvider');
  useSyncExternalStore(s.subscribe, s.getVersion, s.getVersion);
  return s;
}
