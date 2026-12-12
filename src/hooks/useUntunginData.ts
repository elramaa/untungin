import { useCallback, useMemo, useState } from 'react';
import { businessService } from '../services/businessService';
import { Ingredient, Product } from '../types';

export function useUntunginData() {
  const [snapshot, setSnapshot] = useState(() =>
    businessService.getInitialSnapshot()
  );

  const ingredientsMap = useMemo(
    () => new Map(snapshot.ingredients.map((item) => [item.id, item])),
    [snapshot.ingredients]
  );

  const productSummaries = useMemo(
    () =>
      businessService.buildProductSummaries(
        snapshot.products,
        snapshot.ingredients,
        snapshot.salesRecords
      ),
    [snapshot.products, snapshot.ingredients, snapshot.salesRecords]
  );

  const financialOverview = useMemo(
    () =>
      businessService.buildFinancialOverview(
        productSummaries,
        snapshot.operationalCosts
      ),
    [productSummaries, snapshot.operationalCosts]
  );

  const businessInsights = useMemo(
    () =>
      businessService.buildBusinessInsights(
        snapshot.ingredients,
        productSummaries
      ),
    [snapshot.ingredients, productSummaries]
  );

  const addIngredient = useCallback(
    (payload: Omit<Ingredient, 'id'>) => {
      const id = `ing-${Date.now()}`;
      const newIngredient: Ingredient = { id, ...payload };
      setSnapshot((prev) => ({
        ...prev,
        ingredients: [newIngredient, ...prev.ingredients],
        priceHistory: [
          ...prev.priceHistory,
          {
            id: `hist-${Date.now()}`,
            ingredientId: id,
            date: payload.lastUpdated,
            price: payload.currentPrice,
            note: 'Penambahan bahan baku baru (lokal)',
          },
        ],
      }));
    },
    []
  );

  const updateIngredient = useCallback(
    (id: string, payload: Omit<Ingredient, 'id'>) => {
      setSnapshot((prev) => {
        const existing = prev.ingredients.find((item) => item.id === id);
        const updatedIngredients = prev.ingredients.map((item) =>
          item.id === id ? { id, ...payload } : item
        );
        const priceChanged =
          existing && existing.currentPrice !== payload.currentPrice;

        return {
          ...prev,
          ingredients: updatedIngredients,
          priceHistory: priceChanged
            ? [
                ...prev.priceHistory,
                {
                  id: `hist-${Date.now()}`,
                  ingredientId: id,
                  date: payload.lastUpdated,
                  price: payload.currentPrice,
                  note: 'Pembaruan harga beli bahan baku',
                },
              ]
            : prev.priceHistory,
        };
      });
    },
    []
  );

  const addProduct = useCallback((payload: Omit<Product, 'id'>) => {
    const id = `prod-${Date.now()}`;
    const newProduct: Product = { id, ...payload };
    setSnapshot((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
      salesRecords: [
        ...prev.salesRecords,
        {
          id: `sale-${Date.now()}`,
          productId: id,
          period: 'Desember 2026 (Simulasi 30 Hari)',
          unitsSold: 120,
          revenue: 120 * payload.sellingPrice,
          date: new Date().toISOString().slice(0, 10),
        },
      ],
    }));
  }, []);

  const updateProduct = useCallback(
    (id: string, payload: Omit<Product, 'id'>) => {
      setSnapshot((prev) => ({
        ...prev,
        products: prev.products.map((item) =>
          item.id === id ? { id, ...payload } : item
        ),
        salesRecords: prev.salesRecords.map((rec) =>
          rec.productId === id
            ? { ...rec, revenue: rec.unitsSold * payload.sellingPrice }
            : rec
        ),
      }));
    },
    []
  );

  const resetDemoData = useCallback(() => {
    setSnapshot(businessService.getInitialSnapshot());
  }, []);

  return {
    business: snapshot.business,
    ingredients: snapshot.ingredients,
    ingredientsMap,
    priceHistory: snapshot.priceHistory,
    products: snapshot.products,
    operationalCosts: snapshot.operationalCosts,
    salesRecords: snapshot.salesRecords,
    productSummaries,
    financialOverview,
    businessInsights,
    addIngredient,
    updateIngredient,
    addProduct,
    updateProduct,
    resetDemoData,
  };
}
