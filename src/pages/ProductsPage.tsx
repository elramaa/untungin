import { useEffect, useMemo, useState } from 'react';
import { Coffee, Plus, Search } from 'lucide-react';
import {
  Ingredient,
  Product,
  ProductCategory,
  ProductFinancialSummary,
} from '../types';
import { formatPercentage, formatRupiah } from '../utils/formatters';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { ProductDetailPanel } from '../components/products/ProductDetailPanel';
import { ProductFormModal } from '../components/products/ProductFormModal';

const PRODUCT_CATEGORIES: ('Semua' | ProductCategory)[] = [
  'Semua',
  'Kopi Susu',
  'Kopi Hitam',
  'Non-Kopi',
];

interface ProductsPageProps {
  productSummaries: ProductFinancialSummary[];
  ingredients: Ingredient[];
  ingredientsMap: Map<string, Ingredient>;
  onAddProduct: (payload: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, payload: Omit<Product, 'id'>) => void;
}

export function ProductsPage({
  productSummaries,
  ingredients,
  ingredientsMap,
  onAddProduct,
  onUpdateProduct,
}: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | ProductCategory
  >('Semua');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    productSummaries[0]?.product.id || ''
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filteredSummaries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return productSummaries.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' ||
        item.product.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.product.name.toLowerCase().includes(q) ||
        item.product.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [productSummaries, searchQuery, selectedCategory]);

  useEffect(() => {
    if (
      filteredSummaries.length > 0 &&
      !filteredSummaries.some((s) => s.product.id === selectedProductId)
    ) {
      setSelectedProductId(filteredSummaries[0].product.id);
    }
  }, [filteredSummaries, selectedProductId]);

  const activeSummary = useMemo(
    () =>
      filteredSummaries.find((s) => s.product.id === selectedProductId) ||
      null,
    [filteredSummaries, selectedProductId]
  );

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (summary: ProductFinancialSummary) => {
    setEditingProduct(summary.product);
    setIsModalOpen(true);
  };

  const handleSave = (payload: Omit<Product, 'id'>) => {
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, payload);
    } else {
      onAddProduct(payload);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#18201B]">
            Katalog Produk & Komposisi Resep
          </h2>
          <p className="mt-1 text-xs text-[#616E65] tabular-nums">
            {productSummaries.length} menu aktif · HPP dihitung langsung dari harga bahan baku terbaru
          </p>
        </div>

        <Button onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" />
          <span>Tambah Produk</span>
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A867D]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama menu..."
            aria-label="Cari produk"
            className="w-full rounded-lg border border-[#D8DDD6] bg-white py-2 pl-9 pr-3 text-sm text-[#18201B] placeholder:text-[#869189] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 min-h-[40px]"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E7E2] bg-white p-1"
          role="tablist"
          aria-label="Filter kategori produk"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#526056] hover:bg-[#F3F5F2] hover:text-[#18201B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Content */}
      {filteredSummaries.length === 0 ? (
        <EmptyState
          icon={Coffee}
          title="Produk tidak ditemukan"
          description="Belum ada produk yang sesuai dengan kata kunci atau kategori yang dipilih."
          actionLabel="Reset Filter"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory('Semua');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Product List */}
          <div className="lg:col-span-5 rounded-xl border border-[#E4E7E2] bg-white overflow-hidden">
            <div className="border-b border-[#ECEFEA] bg-[#FAFBF9] px-4 py-3 text-xs font-medium text-[#616E65]">
              Pilih menu untuk rincian resep ({filteredSummaries.length})
            </div>
            <div className="divide-y divide-[#ECEFEA]">
              {filteredSummaries.map((item) => {
                const isSelected = item.product.id === activeSummary?.product.id;
                const isLoss = item.profitPerUnit < 0;
                const isTight = !isLoss && item.marginPercent < 45;

                return (
                  <button
                    key={item.product.id}
                    type="button"
                    onClick={() => setSelectedProductId(item.product.id)}
                    className={`w-full px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EFF5F1]'
                        : 'bg-white hover:bg-[#FAFBF9]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            isSelected ? 'text-[#1B4332]' : 'text-[#18201B]'
                          }`}
                        >
                          {item.product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#616E65] tabular-nums">
                          {item.product.category} · {item.product.recipe.length}{' '}
                          bahan
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-[#18201B] tabular-nums">
                          {formatRupiah(item.product.sellingPrice)}
                        </p>
                        <p
                          className={`mt-0.5 text-xs font-medium tabular-nums ${
                            isLoss
                              ? 'text-[#DC2626]'
                              : isTight
                                ? 'text-[#D97706]'
                                : 'text-[#15803D]'
                          }`}
                        >
                          Margin {formatPercentage(item.marginPercent)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs text-[#616E65] tabular-nums">
                      <span>HPP: {formatRupiah(item.hpp)}</span>
                      <span>Laba: {formatRupiah(item.profitPerUnit)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Detail & Recipe Composition */}
          <div className="lg:col-span-7">
            <ProductDetailPanel
              summary={activeSummary}
              ingredientsMap={ingredientsMap}
              onEdit={handleOpenEdit}
            />
          </div>
        </div>
      )}

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingProduct={editingProduct}
        ingredients={ingredients}
        onSave={handleSave}
      />
    </div>
  );
}
