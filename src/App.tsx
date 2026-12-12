import { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { useUntunginData } from './hooks/useUntunginData';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { DashboardPage } from './pages/DashboardPage';
import { IngredientsPage } from './pages/IngredientsPage';
import { ProductsPage } from './pages/ProductsPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { AppPage } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('dashboard');
  const {
    business,
    ingredients,
    ingredientsMap,
    priceHistory,
    productSummaries,
    financialOverview,
    businessInsights,
    addIngredient,
    updateIngredient,
    addProduct,
    updateProduct,
    resetDemoData,
  } = useUntunginData();

  return (
    <AppShell
      activePage={activePage}
      onNavigate={setActivePage}
      business={business}
      onResetDemoData={resetDemoData}
    >
      {activePage === 'dashboard' && (
        <DashboardPage
          business={business}
          ingredients={ingredients}
          productSummaries={productSummaries}
          financialOverview={financialOverview}
          businessInsights={businessInsights}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'ingredients' && (
        <IngredientsPage
          ingredients={ingredients}
          priceHistory={priceHistory}
          onAddIngredient={addIngredient}
          onUpdateIngredient={updateIngredient}
        />
      )}

      {activePage === 'products' && (
        <ProductsPage
          productSummaries={productSummaries}
          ingredients={ingredients}
          ingredientsMap={ingredientsMap}
          onAddProduct={addProduct}
          onUpdateProduct={updateProduct}
        />
      )}

      {activePage === 'analytics' && (
        <AnalyticsPage
          productSummaries={productSummaries}
          totalGrossProfit={financialOverview.totalGrossProfit}
        />
      )}

      {activePage === 'simulator' && (
        <SimulatorPage
          ingredients={ingredients}
          ingredientsMap={ingredientsMap}
          productSummaries={productSummaries}
          financialOverview={financialOverview}
        />
      )}
    </AppShell>
  );
}
