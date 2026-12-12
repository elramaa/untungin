import { ProductFinancialSummary } from '../types';
import { ProfitabilityCharts } from '../components/analytics/ProfitabilityCharts';
import { ProfitabilityHighlightCards } from '../components/analytics/ProfitabilityHighlightCards';
import { ProfitabilityRankingTable } from '../components/analytics/ProfitabilityRankingTable';

interface AnalyticsPageProps {
  productSummaries: ProductFinancialSummary[];
  totalGrossProfit: number;
}

export function AnalyticsPage({
  productSummaries,
  totalGrossProfit,
}: AnalyticsPageProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E4E7E2] bg-white px-5 py-4">
        <h2 className="text-base font-semibold text-[#18201B]">
          Analisis Profitabilitas Menu Kopi Senja
        </h2>
        <p className="mt-0.5 text-xs text-[#616E65]">
          Evaluasi kontribusi margin dan daya saing tiap produk berdasarkan data simulasi penjualan 30 hari
        </p>
      </div>

      <ProfitabilityHighlightCards
        summaries={productSummaries}
        totalGrossProfit={totalGrossProfit}
      />

      <ProfitabilityCharts summaries={productSummaries} />

      <ProfitabilityRankingTable
        summaries={productSummaries}
        totalGrossProfit={totalGrossProfit}
      />
    </div>
  );
}
