import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { SIMULATION_STRATEGIES } from '../data/demoData';
import {
  Ingredient,
  ProductFinancialSummary,
  SimulationStrategy,
} from '../types';
import { calculateProductHpp } from '../utils/calculations';
import { IngredientPriceControls } from '../components/simulator/IngredientPriceControls';
import {
  SimulatedProductRow,
  SimulationComparison,
} from '../components/simulator/SimulationComparison';
import { StrategyCards } from '../components/simulator/StrategyCards';

interface SimulatorPageProps {
  ingredients: Ingredient[];
  ingredientsMap: Map<string, Ingredient>;
  productSummaries: ProductFinancialSummary[];
  financialOverview: {
    totalRevenue: number;
    totalHpp: number;
    estimatedNetProfit: number;
    totalOperationalCost: number;
    averageMargin: number;
  };
}

const DEFAULT_SELECTED_IDS = ['ing-kopi', 'ing-susu-segar', 'ing-matcha'];
const DEFAULT_ADJUSTMENTS: Record<string, number> = {
  'ing-kopi': 15,
  'ing-susu-segar': 10,
  'ing-matcha': 15,
};

export function SimulatorPage({
  ingredients,
  ingredientsMap,
  productSummaries,
  financialOverview,
}: SimulatorPageProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    DEFAULT_SELECTED_IDS.filter((id) => ingredientsMap.has(id))
  );
  const [adjustments, setAdjustments] =
    useState<Record<string, number>>(DEFAULT_ADJUSTMENTS);
  const [selectedStrategyId, setSelectedStrategyId] =
    useState<SimulationStrategy['id']>('hold_price');

  const activeStrategy = useMemo(
    () =>
      SIMULATION_STRATEGIES.find((s) => s.id === selectedStrategyId) ||
      SIMULATION_STRATEGIES[0],
    [selectedStrategyId]
  );

  const handleToggleIngredient = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleChangeAdjustment = (id: string, pct: number) => {
    setAdjustments((prev) => ({ ...prev, [id]: pct }));
  };

  const handleResetAll = () => {
    setSelectedIds(DEFAULT_SELECTED_IDS.filter((id) => ingredientsMap.has(id)));
    setAdjustments({ ...DEFAULT_ADJUSTMENTS });
    setSelectedStrategyId('hold_price');
  };

  const simulationResult = useMemo(() => {
    const multiplierMap: Record<string, number> = {};
    ingredients.forEach((ing) => {
      const pct = selectedIds.includes(ing.id) ? adjustments[ing.id] ?? 0 : 0;
      const costEfficiencyFactor =
        1 - activeStrategy.ingredientCostSavingPct / 100;
      multiplierMap[ing.id] = (1 + pct / 100) * costEfficiencyFactor;
    });

    let totalRevenue = 0;
    let totalHpp = 0;

    const productRows: SimulatedProductRow[] = productSummaries.map(
      (baseline) => {
        const simulatedSellingPrice =
          baseline.product.sellingPrice *
          (1 + activeStrategy.priceAdjustmentPct / 100);
        const simulatedHpp = calculateProductHpp(
          baseline.product,
          ingredientsMap,
          multiplierMap
        );
        const simulatedProfitPerUnit = simulatedSellingPrice - simulatedHpp;
        const simulatedMarginPercent =
          simulatedSellingPrice > 0
            ? (simulatedProfitPerUnit / simulatedSellingPrice) * 100
            : 0;

        const simulatedUnits = Math.round(
          baseline.unitsSold * (1 + activeStrategy.volumeImpactPct / 100)
        );
        totalRevenue += simulatedSellingPrice * simulatedUnits;
        totalHpp += simulatedHpp * simulatedUnits;

        return {
          baseline,
          simulatedSellingPrice,
          simulatedHpp,
          simulatedProfitPerUnit,
          simulatedMarginPercent,
        };
      }
    );

    const totalGrossProfit = totalRevenue - totalHpp;
    const estimatedNetProfit =
      totalGrossProfit - financialOverview.totalOperationalCost;
    const averageMargin =
      totalRevenue > 0 ? (totalGrossProfit / totalRevenue) * 100 : 0;

    return {
      productRows,
      overview: {
        totalRevenue,
        totalHpp,
        estimatedNetProfit,
        averageMargin,
      },
    };
  }, [
    ingredients,
    selectedIds,
    adjustments,
    activeStrategy,
    productSummaries,
    ingredientsMap,
    financialOverview.totalOperationalCost,
  ]);

  return (
    <div className="space-y-6">
      {/* Scope / Stage Note */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E4E7E2] bg-white px-5 py-3.5 text-xs text-[#435047]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
        <p>
          <strong className="font-semibold text-[#18201B]">
            Simulasi Tahap Awal (Data Demonstrasi):
          </strong>{' '}
          Antarmuka ini menampilkan proyeksi ilustratif berbasis data fiktif Kopi Senja untuk membantu membandingkan sensitivitas harga bahan baku dan pilihan strategi bisnis.
        </p>
      </div>

      {/* Ingredient Price Simulation Controls */}
      <IngredientPriceControls
        ingredients={ingredients}
        adjustments={adjustments}
        selectedIds={selectedIds}
        onToggleIngredient={handleToggleIngredient}
        onChangeAdjustment={handleChangeAdjustment}
        onResetAll={handleResetAll}
      />

      {/* Strategy Selection Cards */}
      <StrategyCards
        strategies={SIMULATION_STRATEGIES}
        selectedStrategyId={selectedStrategyId}
        onSelectStrategy={setSelectedStrategyId}
      />

      {/* Side-by-Side Baseline vs Simulated Outcomes */}
      <SimulationComparison
        baselineOverview={{
          totalRevenue: financialOverview.totalRevenue,
          totalHpp: financialOverview.totalHpp,
          estimatedNetProfit: financialOverview.estimatedNetProfit,
          averageMargin: financialOverview.averageMargin,
        }}
        simulatedOverview={simulationResult.overview}
        productRows={simulationResult.productRows}
        strategyTitle={activeStrategy.title}
      />
    </div>
  );
}
