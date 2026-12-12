import { Info } from 'lucide-react';
import {
  AppPage,
  Business,
  BusinessInsightItem,
  Ingredient,
  ProductFinancialSummary,
} from '../types';
import { getIngredientPriceChangePct } from '../utils/calculations';
import { BusinessInsightsPreview } from '../components/dashboard/BusinessInsightsPreview';
import { IngredientPriceMonitor } from '../components/dashboard/IngredientPriceMonitor';
import { ProductProfitabilityTable } from '../components/dashboard/ProductProfitabilityTable';
import { SummaryCards } from '../components/dashboard/SummaryCards';

interface DashboardPageProps {
  business: Business;
  ingredients: Ingredient[];
  productSummaries: ProductFinancialSummary[];
  financialOverview: {
    totalRevenue: number;
    estimatedNetProfit: number;
    totalOperationalCost: number;
    totalUnitsSold: number;
    averageMargin: number;
  };
  businessInsights: BusinessInsightItem[];
  onNavigate: (page: AppPage) => void;
}

export function DashboardPage({
  business,
  ingredients,
  productSummaries,
  financialOverview,
  businessInsights,
  onNavigate,
}: DashboardPageProps) {
  const risingIngredientsCount = ingredients.filter(
    (ing) => getIngredientPriceChangePct(ing) > 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Demonstration Data Notice */}
      <div className="flex flex-col gap-2 rounded-xl border border-[#E4E7E2] bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start sm:items-center gap-2.5 text-xs text-[#435047]">
          <Info className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong className="font-semibold text-[#18201B]">
              Data Contoh Simulasi ({business.name}):
            </strong>{' '}
            Seluruh data penjualan, harga bahan baku, dan estimasi laba di bawah ini adalah data demonstrasi fiktif untuk menguji alur analisis bisnis.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('simulator')}
          className="self-start sm:self-auto text-xs font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          Buka Business Simulator
        </button>
      </div>

      {/* Financial Summary Cards */}
      <SummaryCards
        totalRevenue={financialOverview.totalRevenue}
        estimatedNetProfit={financialOverview.estimatedNetProfit}
        totalOperationalCost={financialOverview.totalOperationalCost}
        totalUnitsSold={financialOverview.totalUnitsSold}
        averageMargin={financialOverview.averageMargin}
        totalProducts={productSummaries.length}
        totalIngredients={ingredients.length}
        risingIngredientsCount={risingIngredientsCount}
      />

      {/* Two-Column Monitoring & Profitability Tables */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <IngredientPriceMonitor
          ingredients={ingredients}
          onViewAll={() => onNavigate('ingredients')}
        />
        <ProductProfitabilityTable
          summaries={productSummaries}
          onViewAll={() => onNavigate('products')}
        />
      </div>

      {/* Insight Bisnis Preview */}
      <BusinessInsightsPreview
        insights={businessInsights}
        onNavigate={onNavigate}
      />
    </div>
  );
}
