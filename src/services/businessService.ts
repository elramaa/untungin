import {
  DEMO_BUSINESS,
  DEMO_INGREDIENTS,
  DEMO_OPERATIONAL_COSTS,
  DEMO_PRICE_HISTORY,
  DEMO_PRODUCTS,
  DEMO_SALES_RECORDS,
} from '../data/demoData';
import {
  Business,
  BusinessInsightItem,
  Ingredient,
  IngredientPriceHistory,
  OperationalCost,
  Product,
  ProductFinancialSummary,
  SalesRecord,
} from '../types';
import {
  calculateMonthlyOperationalTotal,
  calculateProductFinancialSummary,
  getIngredientPriceChangePct,
} from '../utils/calculations';
import { formatPercentage, formatRupiah } from '../utils/formatters';

export interface BusinessSnapshot {
  business: Business;
  ingredients: Ingredient[];
  priceHistory: IngredientPriceHistory[];
  products: Product[];
  operationalCosts: OperationalCost[];
  salesRecords: SalesRecord[];
}

/**
 * Layanan data lokal untuk tahap fondasi Untungin.
 * Disiapkan agar mudah diganti dengan pemanggilan API / Supabase PostgreSQL di tahap berikutnya.
 */
export const businessService = {
  getInitialSnapshot(): BusinessSnapshot {
    return {
      business: DEMO_BUSINESS,
      ingredients: DEMO_INGREDIENTS.map((item) => ({ ...item })),
      priceHistory: DEMO_PRICE_HISTORY.map((item) => ({ ...item })),
      products: DEMO_PRODUCTS.map((item) => ({
        ...item,
        recipe: item.recipe.map((r) => ({ ...r })),
      })),
      operationalCosts: DEMO_OPERATIONAL_COSTS.map((item) => ({ ...item })),
      salesRecords: DEMO_SALES_RECORDS.map((item) => ({ ...item })),
    };
  },

  buildProductSummaries(
    products: Product[],
    ingredients: Ingredient[],
    salesRecords: SalesRecord[]
  ): ProductFinancialSummary[] {
    const ingredientsMap = new Map(ingredients.map((i) => [i.id, i]));
    return products.map((product) =>
      calculateProductFinancialSummary(product, ingredientsMap, salesRecords)
    );
  },

  buildFinancialOverview(
    summaries: ProductFinancialSummary[],
    operationalCosts: OperationalCost[]
  ) {
    const totalRevenue = summaries.reduce((acc, s) => acc + s.totalRevenue, 0);
    const totalHpp = summaries.reduce((acc, s) => acc + s.totalHpp, 0);
    const totalGrossProfit = totalRevenue - totalHpp;
    const totalOperationalCost =
      calculateMonthlyOperationalTotal(operationalCosts);
    const estimatedNetProfit = totalGrossProfit - totalOperationalCost;
    const totalUnitsSold = summaries.reduce((acc, s) => acc + s.unitsSold, 0);
    const averageMargin =
      totalRevenue > 0 ? (totalGrossProfit / totalRevenue) * 100 : 0;

    return {
      totalRevenue,
      totalHpp,
      totalGrossProfit,
      totalOperationalCost,
      estimatedNetProfit,
      totalUnitsSold,
      averageMargin,
    };
  },

  buildBusinessInsights(
    ingredients: Ingredient[],
    summaries: ProductFinancialSummary[]
  ): BusinessInsightItem[] {
    const insights: BusinessInsightItem[] = [];

    const risingIngredients = ingredients
      .map((ing) => ({
        ingredient: ing,
        changePct: getIngredientPriceChangePct(ing),
      }))
      .filter((item) => item.changePct > 5)
      .sort((a, b) => b.changePct - a.changePct);

    if (risingIngredients.length > 0) {
      const top = risingIngredients[0];
      const affectedProducts = summaries.filter((s) =>
        s.product.recipe.some((r) => r.ingredientId === top.ingredient.id)
      );
      insights.push({
        id: 'insight-top-increase',
        severity: 'warning',
        title: `Kenaikan harga ${top.ingredient.name} menekan biaya produksi`,
        summary: `Harga beli naik ${formatPercentage(top.changePct, { showSign: true })} menjadi ${formatRupiah(top.ingredient.currentPrice)} per ${top.ingredient.packageLabel}. Terdapat ${affectedProducts.length} menu yang memakai bahan ini.`,
        impactLabel: `${affectedProducts.length} produk terdampak`,
        relatedPage: 'ingredients',
      });
    }

    const lowestMargin = [...summaries].sort(
      (a, b) => a.marginPercent - b.marginPercent
    )[0];
    if (lowestMargin) {
      insights.push({
        id: 'insight-lowest-margin',
        severity: lowestMargin.marginPercent < 45 ? 'negative' : 'warning',
        title: `${lowestMargin.product.name} memiliki margin terendah (${formatPercentage(lowestMargin.marginPercent)})`,
        summary: `HPP saat ini mencapai ${formatRupiah(lowestMargin.hpp)} dari harga jual ${formatRupiah(lowestMargin.product.sellingPrice)}. Evaluasi penyesuaian harga atau takaran resep di simulator.`,
        impactLabel: `Laba ${formatRupiah(lowestMargin.profitPerUnit)} / cup`,
        relatedPage: 'simulator',
      });
    }

    const topContributor = [...summaries].sort(
      (a, b) => b.totalGrossProfit - a.totalGrossProfit
    )[0];
    if (topContributor) {
      insights.push({
        id: 'insight-top-contributor',
        severity: 'positive',
        title: `${topContributor.product.name} menjadi penyumbang laba kotor terbesar`,
        summary: `Menghasilkan estimasi laba kotor ${formatRupiah(topContributor.totalGrossProfit)} dari ${topContributor.unitsSold} porsi terjual dengan margin ${formatPercentage(topContributor.marginPercent)}.`,
        impactLabel: `Margin ${formatPercentage(topContributor.marginPercent)}`,
        relatedPage: 'analytics',
      });
    }

    return insights;
  },
};
