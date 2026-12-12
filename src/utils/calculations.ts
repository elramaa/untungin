import {
  Ingredient,
  OperationalCost,
  Product,
  ProductFinancialSummary,
  SalesRecord,
} from '../types';

export function getIngredientUnitCost(
  ingredient: Ingredient,
  priceOverride?: number
): number {
  const price = priceOverride ?? ingredient.currentPrice;
  if (ingredient.packageSize <= 0) return 0;
  return price / ingredient.packageSize;
}

export function getIngredientPriceChangePct(ingredient: Ingredient): number {
  if (ingredient.previousPrice <= 0) return 0;
  return (
    ((ingredient.currentPrice - ingredient.previousPrice) /
      ingredient.previousPrice) *
    100
  );
}

export function calculateProductHpp(
  product: Product,
  ingredientsMap: Map<string, Ingredient>,
  priceMultiplierByIngredientId?: Record<string, number>
): number {
  return product.recipe.reduce((total, item) => {
    const ingredient = ingredientsMap.get(item.ingredientId);
    if (!ingredient) return total;
    const multiplier = priceMultiplierByIngredientId?.[ingredient.id] ?? 1;
    const unitCost = getIngredientUnitCost(ingredient) * multiplier;
    return total + unitCost * item.quantity;
  }, 0);
}

export function calculateProductFinancialSummary(
  product: Product,
  ingredientsMap: Map<string, Ingredient>,
  salesRecords: SalesRecord[]
): ProductFinancialSummary {
  const hpp = calculateProductHpp(product, ingredientsMap);
  const profitPerUnit = product.sellingPrice - hpp;
  const marginPercent =
    product.sellingPrice > 0 ? (profitPerUnit / product.sellingPrice) * 100 : 0;

  const productSales = salesRecords.filter((s) => s.productId === product.id);
  const unitsSold = productSales.reduce((acc, s) => acc + s.unitsSold, 0);
  const totalRevenue = productSales.reduce((acc, s) => acc + s.revenue, 0);
  const totalHpp = hpp * unitsSold;
  const totalGrossProfit = totalRevenue - totalHpp;

  return {
    product,
    hpp,
    profitPerUnit,
    marginPercent,
    unitsSold,
    totalRevenue,
    totalHpp,
    totalGrossProfit,
  };
}

export function calculateMonthlyOperationalTotal(
  costs: OperationalCost[]
): number {
  return costs.reduce((sum, cost) => {
    if (cost.frequency === 'harian') {
      return sum + cost.amount * 30;
    }
    return sum + cost.amount;
  }, 0);
}
