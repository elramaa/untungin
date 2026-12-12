import { Coffee, Package, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import {
  formatNumber,
  formatPercentage,
  formatRupiah,
  formatRupiahCompact,
} from '../../utils/formatters';

interface SummaryCardsProps {
  totalRevenue: number;
  estimatedNetProfit: number;
  totalOperationalCost: number;
  totalUnitsSold: number;
  averageMargin: number;
  totalProducts: number;
  totalIngredients: number;
  risingIngredientsCount: number;
}

export function SummaryCards({
  totalRevenue,
  estimatedNetProfit,
  totalOperationalCost,
  totalUnitsSold,
  averageMargin,
  totalProducts,
  totalIngredients,
  risingIngredientsCount,
}: SummaryCardsProps) {
  const isNetNegative = estimatedNetProfit < 0;

  return (
    <section
      aria-label="Ringkasan Keuangan"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {/* Total Pendapatan */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Total Pendapatan
          </span>
          <Wallet className="h-4 w-4 text-[#1B4332]" />
        </div>
        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#18201B] tabular-nums">
          {formatRupiah(totalRevenue)}
        </p>
        <p className="mt-1.5 text-xs text-[#616E65] tabular-nums">
          {formatNumber(totalUnitsSold)} porsi terjual · Simulasi 30 hari
        </p>
      </div>

      {/* Estimasi Laba Bersih */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Estimasi Laba Bersih
          </span>
          {isNetNegative ? (
            <TrendingDown className="h-4 w-4 text-[#DC2626]" />
          ) : (
            <TrendingUp className="h-4 w-4 text-[#15803D]" />
          )}
        </div>
        <p
          className={`mt-3 font-display text-2xl font-bold tracking-tight tabular-nums ${
            isNetNegative ? 'text-[#DC2626]' : 'text-[#1B4332]'
          }`}
        >
          {formatRupiah(estimatedNetProfit)}
        </p>
        <p className="mt-1.5 text-xs text-[#616E65] tabular-nums">
          Setelah biaya operasional {formatRupiahCompact(totalOperationalCost)}
        </p>
      </div>

      {/* Total Produk */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Total Produk
          </span>
          <Coffee className="h-4 w-4 text-[#1B4332]" />
        </div>
        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#18201B] tabular-nums">
          {totalProducts} Menu
        </p>
        <p className="mt-1.5 text-xs text-[#616E65] tabular-nums">
          Rata-rata margin kotor {formatPercentage(averageMargin)}
        </p>
      </div>

      {/* Jumlah Bahan Baku */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Jumlah Bahan Baku
          </span>
          <Package className="h-4 w-4 text-[#1B4332]" />
        </div>
        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#18201B] tabular-nums">
          {totalIngredients} Bahan
        </p>
        <p
          className={`mt-1.5 text-xs tabular-nums ${
            risingIngredientsCount > 0 ? 'text-[#D97706]' : 'text-[#616E65]'
          }`}
        >
          {risingIngredientsCount > 0
            ? `${risingIngredientsCount} bahan mengalami kenaikan harga`
            : 'Seluruh harga bahan stabil'}
        </p>
      </div>
    </section>
  );
}
