import { Info, Menu, RotateCcw } from 'lucide-react';
import { AppPage } from '../../types';
import { Button } from '../ui/Button';

const PAGE_TITLES: Record<AppPage, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Ringkasan performa finansial, harga bahan, dan margin produk',
  },
  ingredients: {
    title: 'Bahan Baku',
    subtitle: 'Pantau harga beli terkini, perubahan biaya, dan riwayat pemasok',
  },
  products: {
    title: 'Produk & Resep',
    subtitle: 'Kelola komposisi resep, HPP per porsi, dan margin keuntungan menu',
  },
  analytics: {
    title: 'Analisis Profitabilitas',
    subtitle: 'Peringkat margin, kontribusi laba, dan perbandingan performa menu',
  },
  simulator: {
    title: 'Business Simulator',
    subtitle: 'Simulasikan dampak kenaikan harga bahan baku dan strategi bisnis',
  },
};

interface TopBarProps {
  activePage: AppPage;
  businessName: string;
  onOpenMobileMenu: () => void;
  onResetDemoData: () => void;
}

export function TopBar({
  activePage,
  businessName,
  onOpenMobileMenu,
  onResetDemoData,
}: TopBarProps) {
  const pageInfo = PAGE_TITLES[activePage];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E4E7E2] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE1DA] text-[#18201B] hover:bg-[#F3F5F2] cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs text-[#616E65]">
            <span className="truncate">{businessName}</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#1B4332] truncate">
              {pageInfo.title}
            </span>
          </div>
          <h1 className="text-base sm:text-lg font-semibold text-[#18201B] truncate">
            {pageInfo.title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden md:flex items-center gap-1.5 text-xs text-[#616E65]">
          <Info className="h-3.5 w-3.5 text-[#D97706] shrink-0" />
          <span className="whitespace-nowrap">
            Data Demonstrasi Fiktif
          </span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onResetDemoData}
          title="Kembalikan seluruh data demonstrasi ke kondisi awal"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset Data Contoh</span>
          <span className="sm:hidden">Reset</span>
        </Button>
      </div>
    </header>
  );
}
