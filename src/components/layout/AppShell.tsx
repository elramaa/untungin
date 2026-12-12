import React, { useState } from 'react';
import { AppPage, Business } from '../../types';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  business: Business;
  onResetDemoData: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activePage,
  onNavigate,
  business,
  onResetDemoData,
  children,
}: AppShellProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F6F7F5] text-[#18201B]">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        business={business}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activePage={activePage}
          businessName={business.name}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onResetDemoData={onResetDemoData}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1360px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
