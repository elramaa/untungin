import { AlertTriangle, Award, Layers } from 'lucide-react';
import { ProductFinancialSummary } from '../../types';
import {
  formatNumber,
  formatPercentage,
  formatRupiah,
} from '../../utils/formatters';

interface ProfitabilityHighlightCardsProps {
  summaries: ProductFinancialSummary[];
  totalGrossProfit: number;
}

export function ProfitabilityHighlightCards({
  summaries,
  totalGrossProfit,
}: ProfitabilityHighlightCardsProps) {
  if (summaries.length === 0) return null;

  const byTotalContribution = [...summaries].sort(
    (a, b) => b.totalGrossProfit - a.totalGrossProfit
  );
  const byLowestMargin = [...summaries].sort(
    (a, b) => a.marginPercent - b.marginPercent
  );
  const byHighestMargin = [...summaries].sort(
    (a, b) => b.marginPercent - a.marginPercent
  );

  const topContributor = byTotalContribution[0];
  const lowestMargin = byLowestMargin[0];
  const highestMargin = byHighestMargin[0];

  const topSharePct =
    totalGrossProfit > 0
      ? (topContributor.totalGrossProfit / totalGrossProfit) * 100
      : 0;

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {/* Highest Total Contribution */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Kontributor Laba Tertinggi
          </span>
          <Award className="h-4 w-4 text-[#1B4332]" />
        </div>
        <p className="mt-2.5 font-display text-lg font-bold text-[#18201B]">
          {topContributor.product.name}
        </p>
        <p className="mt-1 text-xl font-bold text-[#1B4332] tabular-nums">
          {formatRupiah(topContributor.totalGrossProfit)}
        </p>
        <p className="mt-1.5 text-xs text-[#616E65] tabular-nums">
          Menyumbang {formatPercentage(topSharePct)} total laba kotor ·{' '}
          {formatNumber(topContributor.unitsSold)} porsi
        </p>
      </div>

      {/* Highest Margin % */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Margin Persentase Tertinggi
          </span>
          <Layers className="h-4 w-4 text-[#15803D]" />
        </div>
        <p className="mt-2.5 font-display text-lg font-bold text-[#18201B]">
          {highestMargin.product.name}
        </p>
        <p className="mt-1 text-xl font-bold text-[#15803D] tabular-nums">
          {formatPercentage(highestMargin.marginPercent)}
        </p>
        <p className="mt-1.5 text-xs text-[#616E65] tabular-nums">
          Laba {formatRupiah(highestMargin.profitPerUnit)} per porsi · HPP{' '}
          {formatRupiah(highestMargin.hpp)}
        </p>
      </div>

      {/* Lowest Margin % */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#616E65]">
            Margin Laba Terendah
          </span>
          <AlertTriangle
            className={`h-4 w-4 ${
              lowestMargin.marginPercent < 0
                ? 'text-[#DC2626]'
                : 'text-[#D97706]'
            }`}
          />
        </div>
        <p className="mt-2.5 font-display text-lg font-bold text-[#18201B]">
          {lowestMargin.product.name}
        </p>
        <p
          className={`mt-1 text-xl font-bold tabular-nums ${
            lowestMargin.marginPercent < 0
              ? 'text-[#DC2626]'
              : 'text-[#D97706]'
          }`}
        >
          {formatPercentage(lowestMargin.marginPercent)}
        </p>
        <p className="mt-1.5 text-xs text-[#616E65] tabular-nums">
          HPP {formatRupiah(lowestMargin.hpp)} dari harga jual{' '}
          {formatRupiah(lowestMargin.product.sellingPrice)}
        </p>
      </div>
    </section>
  );
}
