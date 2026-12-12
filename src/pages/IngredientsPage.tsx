import { useMemo, useState } from 'react';
import { Package, Plus, Search } from 'lucide-react';
import {
  Ingredient,
  IngredientCategory,
  IngredientPriceHistory,
} from '../types';
import { getIngredientPriceChangePct } from '../utils/calculations';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { IngredientFormModal } from '../components/ingredients/IngredientFormModal';
import { IngredientHistoryModal } from '../components/ingredients/IngredientHistoryModal';
import { IngredientTable } from '../components/ingredients/IngredientTable';

const CATEGORIES: ('Semua' | IngredientCategory)[] = [
  'Semua',
  'Kopi & Teh',
  'Susu & Pemanis',
  'Bubuk Minuman',
  'Kemasan',
  'Pelengkap',
];

interface IngredientsPageProps {
  ingredients: Ingredient[];
  priceHistory: IngredientPriceHistory[];
  onAddIngredient: (payload: Omit<Ingredient, 'id'>) => void;
  onUpdateIngredient: (id: string, payload: Omit<Ingredient, 'id'>) => void;
}

export function IngredientsPage({
  ingredients,
  priceHistory,
  onAddIngredient,
  onUpdateIngredient,
}: IngredientsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | IngredientCategory
  >('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIngredient, setEditingIngredient] =
    useState<Ingredient | null>(null);
  const [historyIngredient, setHistoryIngredient] =
    useState<Ingredient | null>(null);

  const filteredIngredients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ingredients.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.supplier && item.supplier.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [ingredients, searchQuery, selectedCategory]);

  const risingCount = ingredients.filter(
    (ing) => getIngredientPriceChangePct(ing) > 0
  ).length;
  const fallingCount = ingredients.filter(
    (ing) => getIngredientPriceChangePct(ing) < 0
  ).length;

  const handleOpenAdd = () => {
    setEditingIngredient(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setIsModalOpen(true);
  };

  const handleSave = (payload: Omit<Ingredient, 'id'>) => {
    if (editingIngredient) {
      onUpdateIngredient(editingIngredient.id, payload);
    } else {
      onAddIngredient(payload);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Summary & Primary Action */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#18201B]">
            Daftar Harga Bahan Baku
          </h2>
          <p className="mt-1 text-xs text-[#616E65] tabular-nums">
            Total {ingredients.length} bahan ·{' '}
            <span className="text-[#D97706] font-medium">
              {risingCount} naik harga
            </span>{' '}
            ·{' '}
            <span className="text-[#15803D] font-medium">
              {fallingCount} turun harga
            </span>
          </p>
        </div>

        <Button onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" />
          <span>Tambah Bahan Baku</span>
        </Button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A867D]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari bahan baku atau pemasok..."
            aria-label="Cari bahan baku"
            className="w-full rounded-lg border border-[#D8DDD6] bg-white py-2 pl-9 pr-3 text-sm text-[#18201B] placeholder:text-[#869189] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 min-h-[40px]"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E7E2] bg-white p-1"
          role="tablist"
          aria-label="Filter kategori bahan baku"
        >
          {CATEGORIES.map((category) => {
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

      {/* Table or Empty State */}
      {filteredIngredients.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Bahan baku tidak ditemukan"
          description="Tidak ada bahan baku yang cocok dengan kata kunci atau kategori yang dipilih."
          actionLabel="Reset Pencarian"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory('Semua');
          }}
        />
      ) : (
        <IngredientTable
          ingredients={filteredIngredients}
          onEdit={handleOpenEdit}
          onViewHistory={(ing) => setHistoryIngredient(ing)}
        />
      )}

      {/* Modals */}
      <IngredientFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingIngredient={editingIngredient}
        onSave={handleSave}
      />

      <IngredientHistoryModal
        ingredient={historyIngredient}
        history={priceHistory}
        onClose={() => setHistoryIngredient(null)}
      />
    </div>
  );
}
