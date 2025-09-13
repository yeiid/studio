'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import SidebarContent from '@/components/sidebar-content';
import TerminalView from '@/components/terminal-view';
import { type LLMStatus } from '@/lib/types';
import { useState, useEffect } from 'react';
import { getInitialStatus } from '@/app/actions';
import { Skeleton } from '../ui/skeleton';

export default function MainLayout() {
  const [status, setStatus] = useState<LLMStatus | null>(null);

  useEffect(() => {
    getInitialStatus().then(setStatus);
  }, []);

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        {status ? (
          <SidebarContent status={status} />
        ) : (
          <div className="p-4 space-y-4">
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-32 w-full" />
             <Skeleton className="h-16 w-full" />
          </div>
        )}
      </Sidebar>
      <SidebarInset>
        <TerminalView onStatusChange={setStatus} initialStatus={status} />
      </SidebarInset>
    </SidebarProvider>
  );
}
