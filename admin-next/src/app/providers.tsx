'use client';
import type { ReactNode } from 'react';
import { ContentProvider } from '@/state/ContentProvider';
import { FeedbackProvider } from '@/components/ui/feedback';
import { AdminShell } from '@/components/shell/AdminShell';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <FeedbackProvider>
      <ContentProvider>
        <AdminShell>{children}</AdminShell>
      </ContentProvider>
    </FeedbackProvider>
  );
}
