import React from 'react';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Coffee,
  LayoutDashboard,
  Package,
  SlidersHorizontal,
  Store,
  X,
} from 'lucide-react';
import { AppPage, Business } from '../../types';

interface NavItem {
  id: AppPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'ingredients', label: 'Bahan Baku', icon: Package },
  { id: 'products', label: 'Produk & Resep', icon: Coffee },
  { id: 'analytics', label: 'Analisis Profitabilitas', icon: BarChart3 },
  { id: 'simulator', label: 'Business Simulator', icon: SlidersHorizontal },
];

interface SidebarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  business: Business;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activePage,
  onNavigate,
  business,
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelectPage = (page: AppPage) => {
    onNavigate(page);
    onCloseMobile();
  };

  const ownerInitials = business.ownerName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#18201B]/35 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#E4E7E2] bg-white transition-all duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isCollapsed ? 'lg:w-[76px]' : 'w-[264px]'}`}
        aria-label="Navigasi utama"
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E7EBE5] px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B4332] text-white font-display font-bold text-base">
              U
            </div>
            {!isCollapsed && (
              <span className="font-display text-lg font-bold tracking-tight text-[#18201B] whitespace-nowrap truncate">
                Untungin
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
            className="hidden lg:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#616E65] hover:bg-[#F2F4F1] hover:text-[#18201B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B4332]"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup menu"
            className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#616E65] hover:bg-[#F2F4F1] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Business Profile Section */}
        <div className="border-b border-[#E7EBE5] px-3 py-3.5">
          <div
            className={`flex items-center gap-3 rounded-lg bg-[#F6F7F5] px-2.5 py-2.5 ${
              isCollapsed ? 'justify-center' : ''
            }`}
            title={`${business.name} — ${business.type}`}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#DCE1DA] bg-white text-[#1B4332]">
              <Store className="h-4 w-4" />
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#18201B] truncate">
                  {business.name}
                </p>
                <p className="text-xs text-[#616E65] truncate">
                  {business.type}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                title={isCollapsed ? item.label : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B4332] min-h-[42px] ${
                  isCollapsed ? 'justify-center px-2' : ''
                } ${
                  isActive
                    ? 'bg-[#EAF2ED] text-[#1B4332] font-semibold'
                    : 'text-[#4A574E] font-medium hover:bg-[#F4F6F3] hover:text-[#18201B]'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive ? 'text-[#1B4332]' : 'text-[#6D7A71]'
                  }`}
                />
                {!isCollapsed && (
                  <span className="whitespace-nowrap truncate">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="border-t border-[#E7EBE5] p-3">
          <div
            className={`flex items-center gap-3 rounded-lg px-2 py-2 ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-xs font-semibold text-white">
              {ownerInitials}
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#18201B] truncate">
                  {business.ownerName}
                </p>
                <p className="text-xs text-[#616E65] truncate">
                  {business.ownerRole} · {business.city}
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
