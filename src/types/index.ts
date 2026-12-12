export type AppPage =
  | 'dashboard'
  | 'ingredients'
  | 'products'
  | 'analytics'
  | 'simulator';

export type IngredientCategory =
  | 'Kopi & Teh'
  | 'Susu & Pemanis'
  | 'Bubuk Minuman'
  | 'Kemasan'
  | 'Pelengkap';

export type IngredientUnit = 'gram' | 'ml' | 'pcs';

export type ProductCategory = 'Kopi Susu' | 'Kopi Hitam' | 'Non-Kopi';

export type OperationalCostFrequency = 'bulanan' | 'harian';

export interface Business {
  id: string;
  name: string;
  type: string;
  city: string;
  ownerName: string;
  ownerRole: string;
  currency: 'IDR';
  locale: 'id-ID';
  isDemo: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  unit: IngredientUnit;
  packageSize: number;
  packageLabel: string;
  currentPrice: number;
  previousPrice: number;
  lastUpdated: string;
  supplier?: string;
}

export interface IngredientPriceHistory {
  id: string;
  ingredientId: string;
  date: string;
  price: number;
  note: string;
}

export interface RecipeItem {
  ingredientId: string;
  quantity: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  sellingPrice: number;
  description: string;
  recipe: RecipeItem[];
  isActive: boolean;
}

export interface OperationalCost {
  id: string;
  name: string;
  amount: number;
  frequency: OperationalCostFrequency;
  category: string;
}

export interface SalesRecord {
  id: string;
  productId: string;
  period: string;
  unitsSold: number;
  revenue: number;
  date: string;
}

export interface ProductFinancialSummary {
  product: Product;
  hpp: number;
  profitPerUnit: number;
  marginPercent: number;
  unitsSold: number;
  totalRevenue: number;
  totalHpp: number;
  totalGrossProfit: number;
}

export interface BusinessInsightItem {
  id: string;
  severity: 'warning' | 'negative' | 'positive';
  title: string;
  summary: string;
  impactLabel: string;
  relatedPage: AppPage;
}

export interface SimulationStrategy {
  id: 'hold_price' | 'raise_price' | 'optimize_cost' | 'combined';
  title: string;
  subtitle: string;
  description: string;
  priceAdjustmentPct: number;
  ingredientCostSavingPct: number;
  volumeImpactPct: number;
}
